import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  UserCheck, ShieldCheck, CheckCircle2, AlertCircle, Phone, Download, Search,
  Upload, Image as ImageIcon, Check, ExternalLink, Mail, CreditCard, Crop, Award
} from 'lucide-react';
import { resolvePublicUrl } from '../utils/publicUrl';
import {
  ORG_DETAILS,
  MAHARASHTRA_DISTRICTS,
  MembershipApplication,
  Leader,
  DEFAULT_AUTHORITATIVE_LEADERS,
  OFFICIAL_CADRES,
  TEACHER_PROFESSIONAL_QUALIFICATIONS,
  MARATHA_SEVA_SANGH_34_CELLS,
  normalizeOfficialCadre,
} from '../data/mahasanghData';
import { toEnglishDigits } from '../utils/formatters';
import { fetchOfficials, fetchDynamicLeaders } from '../services/rkFirebaseService';
import { OfficialMember, DISTRICT_TALUKAS_MAP } from '../data/rkMaharashtraData';
import {
  generateMembershipCertificatePdf,
  generateOfficialIdCardPdf,
} from '../services/rkPdfGenerator';
import {
  resolveOfficialIdCardForQuery,
  type OfficialIdCardData,
} from '../utils/officialIdCardMatcher';
import { RegisteredMembersDirectory } from './RegisteredMembersDirectory';
import {
  approveApplicationAtomicInFirestore,
  addApprovedMemberToCache,
  findExistingApplicationInFirestore,
  purgeStaleApplicationFromCachesByContact,
} from '../firebase';
import {
  isBlockingApplicationStatus,
  pickActiveDuplicateMatch,
} from '../utils/applicationCleanup';
import { initiateRazorpayPayment } from '../utils/razorpay';
import { uploadCompressedPhotoToCloudinaryOrFallback } from '../utils/cloudinary';
import { deriveGenderFromSalutation } from '../utils/memberGender';
import {
  matchMemberCredentials,
  normalizeVerifyEmail,
  normalizeVerifyPhone,
  type MemberChangeEligibility,
} from '../utils/memberChangeRequestLogic';
import { PassportPhotoCropperModal } from './PassportPhotoCropperModal';
import { MemberChangeRequestModal } from './MemberChangeRequestModal';

interface MembershipTabProps {
  onAddApplication: (
    app: MembershipApplication,
    options?: { skipFirestore?: boolean }
  ) => Promise<void> | void;
  onMemberUpdated?: (updatedMember: MembershipApplication) => Promise<void> | void;
  applications: MembershipApplication[];
  registeredMembersCount?: number | null;
  onTrackRemote?: (query: string) => Promise<MembershipApplication | null>;
  onPurgeLocalContact?: (params: { phone?: string; email?: string; queryTerm?: string }) => void;
  initialTrackQuery?: string;
}

export const MembershipTab: React.FC<MembershipTabProps> = ({
  onAddApplication,
  onMemberUpdated,
  applications,
  registeredMembersCount,
  onTrackRemote,
  onPurgeLocalContact,
  initialTrackQuery,
}) => {
  // Form fields
  const [salutation, setSalutation] = useState('श्री');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [district, setDistrict] = useState('');
  const [taluka, setTaluka] = useState('');
  const [centerName, setCenterName] = useState('');
  const [familyMembers, setFamilyMembers] = useState('');
  const [hobby, setHobby] = useState('');
  const [education, setEducation] = useState('');
  const [professionalQualification, setProfessionalQualification] = useState('');
  const [professional, setProfessional] = useState('');
  const [preferredWing, setPreferredWing] = useState('');
  const [customProfessional, setCustomProfessional] = useState('');
  
  // Passport photo (<200KB base64) with interactive cropper & live ID card preview
  const [photoDataUrl, setPhotoDataUrl] = useState<string>('');
  const [photoSizeKb, setPhotoSizeKb] = useState<number>(0);
  const [photoError, setPhotoError] = useState<string>('');
  const [isUploadingPhoto, setIsUploadingPhoto] = useState<boolean>(false);
  const [rawCropPhotoSrc, setRawCropPhotoSrc] = useState<string>('');
  const [showPhotoCropModal, setShowPhotoCropModal] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Question: आपण सध्या संघटनेचे पदाधिकारी आहात काय?
  const [isOfficial, setIsOfficial] = useState<boolean>(false);
  const [officialDistrict, setOfficialDistrict] = useState<string>('');
  const [officialPost, setOfficialPost] = useState<string>('');
  const [officialTaluka, setOfficialTaluka] = useState<string>('');
  const [selectedOfficialId, setSelectedOfficialId] = useState<string>('');

  // Loaded officials & state/district leaders for automatic matching & Official ID card
  const [allOfficials, setAllOfficials] = useState<OfficialMember[]>([]);
  const [allLeaders, setAllLeaders] = useState<Leader[]>(() => {
    try {
      const stored = localStorage.getItem('mahasangh_dynamic_leadership_v1');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    return DEFAULT_AUTHORITATIVE_LEADERS;
  });

  // Submission & Tracking
  const [submittedApp, setSubmittedApp] = useState<MembershipApplication | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState<boolean>(false);
  const [pendingApp, setPendingApp] = useState<MembershipApplication | null>(null);
  const submittedAppRef = useRef<HTMLDivElement | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [lastTrackedQuery, setLastTrackedQuery] = useState('');
  const [searchResult, setSearchResult] = useState<MembershipApplication | null | 'not_found'>(null);
  const [trackedOfficial, setTrackedOfficial] = useState<OfficialIdCardData | null>(null);
  const [isDownloadingCert, setIsDownloadingCert] = useState<boolean>(false);
  const [isDownloadingOfficialCard, setIsDownloadingOfficialCard] = useState<boolean>(false);
  const [cardDownloadError, setCardDownloadError] = useState<string>('');
  const [isTrackingStatus, setIsTrackingStatus] = useState<boolean>(false);
  const [formAlert, setFormAlert] = useState<string>('');
  const [declarationAccepted, setDeclarationAccepted] = useState<boolean>(false);
  const [isRazorpayLoading, setIsRazorpayLoading] = useState<boolean>(false);
  const [razorpayError, setRazorpayError] = useState<string>('');
  const [isCheckingPaymentStatus, setIsCheckingPaymentStatus] = useState<boolean>(false);
  const [paymentStatusNotice, setPaymentStatusNotice] = useState<string>('');
  const [isSubmittingForm, setIsSubmittingForm] = useState<boolean>(false);
  const [existingPendingMatch, setExistingPendingMatch] = useState<{
    app: MembershipApplication;
    matchedBy: 'phone' | 'email' | 'name';
  } | null>(null);
  const [emailDeliveryStatus, setEmailDeliveryStatus] = useState<'idle' | 'sending' | 'sent' | 'skipped'>('idle');
  const [emailDeliveryAddress, setEmailDeliveryAddress] = useState<string>('');
  const directorySectionRef = useRef<HTMLDivElement | null>(null);
  const trackSectionRef = useRef<HTMLDivElement | null>(null);
  const correctionSectionRef = useRef<HTMLDivElement | null>(null);
  const formSectionRef = useRef<HTMLDivElement | null>(null);
  const [activeJumpTab, setActiveJumpTab] = useState<'directory' | 'track' | 'correction' | 'register'>('directory');
  const initialTrackRanRef = useRef<boolean>(false);

  // Inline member correction verification state (Mobile + Exact Email)
  const [correctionPhone, setCorrectionPhone] = useState('');
  const [correctionEmail, setCorrectionEmail] = useState('');
  const [isVerifyingCorrection, setIsVerifyingCorrection] = useState(false);
  const [correctionError, setCorrectionError] = useState('');
  const [correctionNotice, setCorrectionNotice] = useState('');
  const [verifiedCorrectionSession, setVerifiedCorrectionSession] = useState<{
    member: MembershipApplication;
    eligibility: MemberChangeEligibility;
    verifyToken: string;
    verifiedPhone: string;
    verifiedEmail: string;
  } | null>(null);

  const handleVerifyMemberForCorrection = async (e: React.FormEvent) => {
    e.preventDefault();
    setCorrectionError('');
    setCorrectionNotice('');

    const cleanPhone = normalizeVerifyPhone(correctionPhone);
    const cleanEmail = normalizeVerifyEmail(correctionEmail);

    if (cleanPhone.length !== 10 || !/^[6-9]\d{9}$/.test(cleanPhone)) {
      setCorrectionError('मोबाईल नंबर जुळत नाही किंवा चुकीचा आहे. कृपया वैध 10 अंकी मोबाईल नंबर प्रविष्ट करा.');
      return;
    }
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
      setCorrectionError('ईमेल आयडी जुळत नाही किंवा चुकीचा आहे. कृपया अचूक ईमेल आयडी प्रविष्ट करा.');
      return;
    }

    setIsVerifyingCorrection(true);
    try {
      const res = await fetch('/api/member-change-requests/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: cleanPhone, email: cleanEmail }),
      });
      const data = await res.json().catch(() => ({}));

      // Production MySQL path
      if (res.ok && data?.status === 'ok' && data?.member) {
        const matchedMember = data.member as MembershipApplication;
        const nextEligibility: MemberChangeEligibility = data.eligibility || {
          eligible: true,
          isFirstTime: true,
          approvedCount: 0,
          hasPending: false,
          cooldownDaysRemaining: 0,
        };
        if (!nextEligibility.eligible) {
          setCorrectionNotice(
            nextEligibility.hasPending
              ? 'आपली दुरुस्ती विनंती आधीच मंजुरीसाठी प्रलंबित आहे.'
              : `आपली मागील दुरुस्ती नुकतीच मंजूर झाली आहे. पुढील विनंती ${toEnglishDigits(
                  nextEligibility.cooldownDaysRemaining
                )} दिवसांनंतर करता येईल.`
          );
          return;
        }
        setVerifiedCorrectionSession({
          member: matchedMember,
          eligibility: nextEligibility,
          verifyToken: String(data.verifyToken || ''),
          verifiedPhone: cleanPhone,
          verifiedEmail: cleanEmail,
        });
        return;
      }

      // Preview / Non-MySQL fallback path
      if (res.ok && data?.status === 'fallback_local') {
        const candidateMap = new Map<string, MembershipApplication>();
        for (const app of applications) {
          if (app && app.id) candidateMap.set(app.id, app);
        }
        if (onTrackRemote) {
          try {
            const remoteMatch = await onTrackRemote(cleanPhone);
            if (remoteMatch && remoteMatch.id) {
              candidateMap.set(remoteMatch.id, remoteMatch);
            }
          } catch {
            // Continue with already-loaded candidates
          }
        }

        const localMatch = matchMemberCredentials(
          Array.from(candidateMap.values()),
          cleanPhone,
          cleanEmail
        );
        if (!localMatch.ok) {
          setCorrectionError(localMatch.message);
          return;
        }

        const matchedMember = localMatch.member;
        let nextEligibility: MemberChangeEligibility = {
          eligible: true,
          isFirstTime: true,
          approvedCount: 0,
          hasPending: false,
          cooldownDaysRemaining: 0,
        };

        try {
          const statusRes = await fetch('/api/member-change-requests/status', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              applicationId: matchedMember.id,
              memberNumber: matchedMember.memberNumber,
              phone: matchedMember.phone,
            }),
          });
          if (statusRes.ok) {
            const statusData = await statusRes.json().catch(() => ({}));
            if (statusData?.eligibility) {
              nextEligibility = statusData.eligibility;
            }
          }
        } catch {
          // Proceed with default eligibility on transient status failure
        }

        if (!nextEligibility.eligible) {
          setCorrectionNotice(
            nextEligibility.hasPending
              ? 'आपली दुरुस्ती विनंती आधीच मंजुरीसाठी प्रलंबित आहे.'
              : `आपली मागील दुरुस्ती नुकतीच मंजूर झाली आहे. पुढील विनंती ${toEnglishDigits(
                  nextEligibility.cooldownDaysRemaining
                )} दिवसांनंतर करता येईल.`
          );
          return;
        }

        setVerifiedCorrectionSession({
          member: matchedMember,
          eligibility: nextEligibility,
          verifyToken: '',
          verifiedPhone: cleanPhone,
          verifiedEmail: cleanEmail,
        });
        return;
      }

      setCorrectionError(
        data?.message || 'मोबाईल नंबर किंवा ईमेल आयडी जुळत नाही. कृपया अचूक माहिती प्रविष्ट करा.'
      );
    } catch {
      setCorrectionError('सर्व्हरशी संपर्क होऊ शकला नाही. कृपया इंटरनेट तपासून पुन्हा प्रयत्न करा.');
    } finally {
      setIsVerifyingCorrection(false);
    }
  };

  const handleStartRazorpayCheckout = (app: MembershipApplication) => {
    setIsRazorpayLoading(true);
    setRazorpayError('');
    setPaymentStatusNotice('');

    initiateRazorpayPayment({
      amount: 5000,
      applicationId: app.id,
      fullName: app.fullName,
      phone: app.phone,
      email: app.email,
      district: app.district,
      onSuccess: (paymentId, orderId, _signature, approvedFromServer, paymentProofToken) => {
        setIsRazorpayLoading(false);
        handleConfirmPaymentCompleted(app, {
          paymentId,
          orderId,
          approvedFromServer,
          paymentProofToken,
        });
      },
      onError: (err) => {
        setIsRazorpayLoading(false);
        setRazorpayError(err);
      },
      onDismiss: () => {
        setIsRazorpayLoading(false);
      }
    });
  };

  // Available talukas dynamically populated based on selected district
  const availableTalukas = useMemo(() => {
    if (!district) return [];
    const trimmed = district.trim();
    if (DISTRICT_TALUKAS_MAP[trimmed]) return DISTRICT_TALUKAS_MAP[trimmed];
    const alt1 = trimmed.replace('शी', 'शि');
    if (DISTRICT_TALUKAS_MAP[alt1]) return DISTRICT_TALUKAS_MAP[alt1];
    const alt2 = trimmed.replace('शि', 'शी');
    if (DISTRICT_TALUKAS_MAP[alt2]) return DISTRICT_TALUKAS_MAP[alt2];
    for (const [dKey, list] of Object.entries(DISTRICT_TALUKAS_MAP)) {
      if (dKey.includes(trimmed) || trimmed.includes(dKey)) return list;
    }
    return [];
  }, [district]);

  // Scroll to submission banner at bottom when submittedApp is set
  useEffect(() => {
    if (submittedApp && submittedAppRef.current) {
      submittedAppRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [submittedApp]);

  // Load officials & state/district leaders for automatic matching and Official ID cards
  useEffect(() => {
    fetchOfficials(false)
      .then((data) => setAllOfficials(data))
      .catch((err) => console.warn('Could not load officials for membership form:', err));

    fetchDynamicLeaders(false)
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setAllLeaders(data);
        }
      })
      .catch((err) => console.warn('Could not load leaders for official ID lookup:', err));

    const onLeadershipUpdated = (ev: Event) => {
      const detail = (ev as CustomEvent)?.detail;
      if (Array.isArray(detail) && detail.length > 0) {
        setAllLeaders(detail);
      } else {
        fetchDynamicLeaders(true)
          .then((data) => {
            if (Array.isArray(data) && data.length > 0) setAllLeaders(data);
          })
          .catch(() => {});
      }
    };
    window.addEventListener('mahasangh_leadership_updated', onLeadershipUpdated);
    return () => window.removeEventListener('mahasangh_leadership_updated', onLeadershipUpdated);
  }, []);

  // Re-evaluate matched official whenever leaders/officials hydrate after an active Track Status lookup
  useEffect(() => {
    if (!lastTrackedQuery && (!searchResult || searchResult === 'not_found')) return;
    const memberObj = searchResult && searchResult !== 'not_found' ? searchResult : null;
    const resolved = resolveOfficialIdCardForQuery({
      queryPhone: lastTrackedQuery,
      member: memberObj,
      allLeaders,
      allOfficials,
    });
    setTrackedOfficial(resolved);
    if (resolved && searchResult === 'not_found') {
      setSearchResult(null);
    }
  }, [allOfficials, allLeaders, lastTrackedQuery, searchResult]);

  // Auto-run lookup if landed via ?track=... link (e.g. from approval email)
  useEffect(() => {
    if (!initialTrackQuery || initialTrackRanRef.current) return;
    initialTrackRanRef.current = true;
    const clean = toEnglishDigits(initialTrackQuery.trim());
    if (!clean) return;
    setSearchQuery(clean);
    runTrackLookup(clean).then(() => {
      setTimeout(() => {
        trackSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialTrackQuery]);

  // Officials belonging to selected officialDistrict
  const matchingDistrictOfficials = useMemo(() => {
    if (!officialDistrict) return [];
    return allOfficials.filter((o) => {
      if (o.district === officialDistrict) return true;
      if (
        (officialDistrict === 'अहिल्यानगर' && o.district === 'अहमदनगर') ||
        (officialDistrict === 'अहमदनगर' && o.district === 'अहिल्यानगर')
      ) {
        return true;
      }
      return false;
    });
  }, [allOfficials, officialDistrict]);

  // Standard Post options
  const OFFICIAL_POST_OPTIONS = [
    'जिल्हाध्यक्ष',
    'जिल्हा कार्याध्यक्ष',
    'जिल्हा सरचिटणीस',
    'जिल्हा उपाध्यक्ष',
    'जिल्हा सहचिटणीस',
    'जिल्हा प्रसिद्धीप्रमुख',
    'जिल्हा कोषाध्यक्ष',
    'जिल्हा सल्लागार',
    'जिल्हा संघटक',
    'तालुका अध्यक्ष',
    'तालुका सरचिटणीस',
    'तालुका उपाध्यक्ष',
    'तालुका प्रतिनिधी',
    'राज्य कार्यकारिणी सदस्य',
    'विभागीय समन्वयक'
  ];

  // Helper to detect any English alphabets in text inputs
  const hasEnglishLetters = (val: string): boolean => {
    return /[a-zA-Z]/.test(val || '');
  };

  // Handle Photo selection: open interactive passport cropper locked to exact ID card aspect ratio
  const handlePhotoSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhotoError('');
    const inputEl = e.target;
    const file = inputEl.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setPhotoError('कृपया वैध फोटो फाईल (JPG किंवा PNG) निवडा.');
      inputEl.value = '';
      return;
    }

    try {
      const reader = new FileReader();
      reader.onload = () => {
        const resultUrl = typeof reader.result === 'string' ? reader.result : '';
        if (resultUrl) {
          setRawCropPhotoSrc(resultUrl);
          setShowPhotoCropModal(true);
        }
      };
      reader.onerror = () => {
        setPhotoError('फोटो वाचताना त्रुटी आली. कृपया पुन्हा प्रयत्न करा.');
      };
      reader.readAsDataURL(file);
    } catch (err: any) {
      setPhotoError(err?.message || 'फोटो प्रोसेस करताना त्रुटी आली. कृपया पुन्हा प्रयत्न करा.');
    } finally {
      inputEl.value = '';
    }
  };

  // Upload the exact cropped 360x440 passport photo
  const handleConfirmCroppedPhoto = async (croppedFile: File) => {
    setShowPhotoCropModal(false);
    setPhotoError('');
    setIsUploadingPhoto(true);
    try {
      const result = await uploadCompressedPhotoToCloudinaryOrFallback(croppedFile, 360, 440, 0.78);
      setPhotoDataUrl(result.urlOrBase64);
      setPhotoSizeKb(result.sizeKb);
    } catch (err: any) {
      setPhotoError(err?.message || 'फोटो प्रोसेस करताना त्रुटी आली. कृपया पुन्हा प्रयत्न करा.');
    } finally {
      setIsUploadingPhoto(false);
    }
  };

  // When an official is selected from the dropdown, auto-fill details
  const handleSelectOfficialFromList = (officialId: string) => {
    setSelectedOfficialId(officialId);
    if (!officialId) return;

    const matched = matchingDistrictOfficials.find((m) => m.id === officialId);
    if (matched) {
      if (matched.salutation) setSalutation(matched.salutation.replace('.', ''));
      const combinedName = [matched.firstName, matched.middleName, matched.lastName].filter(Boolean).join(' ');
      setFullName(combinedName);
      if (matched.mobile) setPhone(matched.mobile);
      const normalizedCadre = normalizeOfficialCadre(matched.currentCadre);
      if (
        normalizedCadre &&
        (OFFICIAL_CADRES as readonly string[]).includes(normalizedCadre)
      ) {
        setProfessional(normalizedCadre);
      } else {
        setProfessional('');
      }
      if (matched.appointedPost) setOfficialPost(matched.appointedPost);
      if (matched.taluka) {
        setOfficialTaluka(matched.taluka);
        setTaluka(matched.taluka);
      }
      if (matched.district) {
        setDistrict(matched.district);
        setOfficialDistrict(matched.district);
      }
      if (matched.workingPlace) {
        setAddress(matched.workingPlace);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmittingForm) return;
    setFormAlert('');
    setExistingPendingMatch(null);

    if (!salutation || !fullName.trim() || !phone.trim() || !email.trim() || !address.trim() || !education.trim() || !professionalQualification.trim() || !professional.trim() || !district || !taluka || (taluka && !centerName.trim())) {
      setFormAlert('कृपया सर्व आवश्यक (*) माहिती (ई-मेल, जिल्हा, तालुका व कार्यक्षेत्र / गावाच्या नावासह) अचूकपणे निवडा व भरा.');
      window.scrollTo({ top: 380, behavior: 'smooth' });
      return;
    }

    const marathiRegex = /[\u0900-\u097F]/;
    if (!marathiRegex.test(fullName.trim()) || !marathiRegex.test(centerName.trim())) {
      setFormAlert('कृपया आपले नाव आणि कार्यक्षेत्राचे नाव मराठीतच भरा (कृपया मराठी देवनागरी लिपीचा वापर करा).');
      window.scrollTo({ top: 380, behavior: 'smooth' });
      return;
    }

    const cleanPhone = toEnglishDigits(phone.trim()).replace(/\D/g, '').slice(-10);
    if (cleanPhone.length !== 10) {
      setFormAlert('कृपया 10 अंकी वैध मोबाईल नंबर प्रविष्ट करा.');
      window.scrollTo({ top: 380, behavior: 'smooth' });
      return;
    }

    const normalizedName = fullName.trim().replace(/\s+/g, ' ');
    const normalizedNameLower = normalizedName.toLowerCase();
    const userEnteredEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userEnteredEmail) || /^\d{10}@marathasevasangh\.in$/i.test(userEnteredEmail)) {
      setFormAlert('कृपया वैध ई-मेल पत्ता (Email) प्रविष्ट करा — आपले सदस्यत्व मंजूर झाल्यावर अभिनंदन व सदस्य क्रमांक या ई-मेलवर पाठवला जाईल.');
      window.scrollTo({ top: 380, behavior: 'smooth' });
      return;
    }
    const cleanEmail = userEnteredEmail;

    setIsSubmittingForm(true);
    try {
      // 1. Verify against live Firestore server first (absolute source of truth; ignores stale local cache & deleted/rejected docs)
      const remoteResult = await findExistingApplicationInFirestore({
        phone: cleanPhone,
        email: userEnteredEmail,
        fullName: normalizedName,
      });

      let matchedApp: MembershipApplication | null = remoteResult.match ? remoteResult.match.app : null;
      let matchedBy: 'phone' | 'email' | 'name' = remoteResult.match ? remoteResult.match.matchedBy : 'phone';

      if (!matchedApp) {
        if (remoteResult.verifiedFromServer) {
          // Live Firestore confirmed zero active records -> self-heal any stale local cache/state for this contact
          purgeStaleApplicationFromCachesByContact({ phone: cleanPhone, email: userEnteredEmail });
          onPurgeLocalContact?.({ phone: cleanPhone, email: userEnteredEmail });
        } else {
          // Offline / network fallback only: check active local records without blocking on rejected/name-only
          const localMatch = pickActiveDuplicateMatch(applications, {
            phone: cleanPhone,
            email: userEnteredEmail,
          });
          if (localMatch) {
            matchedApp = localMatch.app;
            matchedBy = localMatch.matchedBy;
          }
        }
      }

      if (matchedApp) {
        const matchLabel =
          matchedBy === 'phone'
            ? `हा मोबाईल नंबर (${cleanPhone})`
            : matchedBy === 'email'
              ? `हा ई-मेल (${userEnteredEmail})`
              : `हे नाव (${normalizedName})`;

        if (matchedApp.status === 'approved') {
          setFormAlert(
            `${matchLabel} वापरून आपला फॉर्म यापूर्वीच भरलेला असून सदस्यत्व मंजूर आहे (सदस्य क्र.: ${matchedApp.memberNumber || ''}). नवीन फॉर्म भरण्याची आवश्यकता नाही — आपण वरील 'अर्जाची स्थिती तपासा' मधून आपले आय-कार्ड डाऊनलोड करू शकता.`
          );
          window.scrollTo({ top: 380, behavior: 'smooth' });
          return;
        } else {
          // Pending application already exists: block duplicate creation and let user pay for existing app
          setExistingPendingMatch({ app: matchedApp, matchedBy });
          setFormAlert(
            `${matchLabel} वापरून आपला फॉर्म यापूर्वीच भरलेला आहे (अर्ज संदर्भ क्र.: ${matchedApp.applicationNumber}, नाव: ${matchedApp.fullName}), परंतु ₹5,000 पेमेंट अद्याप पूर्ण झालेले नाही. कृपया नवीन फॉर्म न भरता या अर्जाचे पेमेंट पूर्ण करा.`
          );
          setPendingApp(matchedApp);
          setShowPaymentModal(true);
          return;
        }
      }

      if (isUploadingPhoto) {
        setFormAlert('फोटो अपलोड होत आहे, कृपया 2 सेकंद थांबा आणि पुन्हा सबमिट करा.');
        window.scrollTo({ top: 420, behavior: 'smooth' });
        return;
      }

      if (!photoDataUrl) {
        setFormAlert('कृपया आपला पासपोर्ट आकाराचा फोटो निवडा.');
        window.scrollTo({ top: 420, behavior: 'smooth' });
        return;
      }

      if (!declarationAccepted) {
        setFormAlert('कृपया खालील "सदस्यत्व स्वयंघोषणापत्र" या चौकटीवर (Checkbox) टिक करा.');
        return;
      }

      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      const newApp: MembershipApplication = {
        id: `app-${Date.now()}`,
        applicationNumber: `MS-2026-${randomSuffix}`,
        salutation,
        gender: deriveGenderFromSalutation(salutation),
        fullName: normalizedName,
        phone: cleanPhone,
        email: cleanEmail,
        address: address.trim(),
        district: district,
        taluka: taluka,
        centerName: centerName.trim(),
        familyMembers: toEnglishDigits(familyMembers.trim()),
        hobby: hobby.trim(),
        education,
        professionalQualification,
        professional: normalizeOfficialCadre(professional),
        preferredWing: preferredWing.trim() || undefined,
        status: 'pending',
        createdAt: new Date().toISOString(),
        photo: photoDataUrl,
        isOfficial,
        officialPost: isOfficial ? officialPost : undefined,
        officialDistrict: isOfficial ? officialDistrict : undefined,
        officialTaluka: isOfficial ? officialTaluka : undefined,
        paymentConfirmed: false,
      };

      // Await Firestore save BEFORE opening Razorpay payment modal so record is guaranteed saved
      await onAddApplication(newApp);
      setPendingApp(newApp);
      setShowPaymentModal(true);
    } finally {
      setIsSubmittingForm(false);
    }
  };

  const handleConfirmPaymentCompleted = async (
    targetApp: MembershipApplication,
    verifiedPayment: {
      paymentId: string;
      orderId?: string;
      approvedFromServer?: Partial<MembershipApplication> | null;
      paymentProofToken?: string;
    }
  ) => {
    const appToApprove = targetApp;
    if (!appToApprove) return;

    const nowIso = new Date().toISOString();
    const serverApp = verifiedPayment.approvedFromServer;

    let finalApp: MembershipApplication;
    if (serverApp && serverApp.status === 'approved' && serverApp.memberNumber) {
      finalApp = {
        ...appToApprove,
        ...serverApp,
        status: 'approved',
        paymentConfirmed: true,
        paymentRef: serverApp.paymentRef || verifiedPayment.paymentId || appToApprove.paymentRef,
      };
    } else {
      // Server verified signature; run single atomic Firestore transaction (idempotent if Webhook already approved)
      const { status: _ignoredStatus, memberNumber: _ignoredNo, ...profileFields } = appToApprove;
      const atomicResult = await approveApplicationAtomicInFirestore({
        appId: appToApprove.id,
        district: appToApprove.district,
        paymentProofToken: verifiedPayment.paymentProofToken,
        extraUpdates: {
          ...profileFields,
          paymentConfirmed: true,
          paymentRef: verifiedPayment.paymentId,
          razorpayPaymentId: verifiedPayment.paymentId,
          razorpayOrderId: verifiedPayment.orderId || '',
        },
      });
      finalApp = {
        ...appToApprove,
        ...atomicResult.application,
        status: 'approved',
        memberNumber: atomicResult.memberNumber,
        approvedAt: atomicResult.application.approvedAt || nowIso,
        paymentConfirmed: true,
        paymentRef: atomicResult.application.paymentRef || verifiedPayment.paymentId,
      };
    }

    await onAddApplication(finalApp, { skipFirestore: true });
    addApprovedMemberToCache(finalApp);
    setSubmittedApp(finalApp);
    setPendingApp(null);
    setShowPaymentModal(false);
    setPaymentStatusNotice('');

    // If searchResult was pending, update searchResult to approved so user immediately sees approved card
    if (searchResult && typeof searchResult !== 'string' && searchResult.id === appToApprove.id) {
      setSearchResult(finalApp);
    }

    // Automatically email official congratulations & member number to the member (non-blocking)
    const memberEmail = (finalApp.email || '').trim();
    const hasRealEmail =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(memberEmail) && !/^\d{10}@mahasangh\.in$/i.test(memberEmail);

    if (hasRealEmail) {
      setEmailDeliveryAddress(memberEmail);
      setEmailDeliveryStatus('sending');
      (async () => {
        try {
          const resp = await fetch('/api/email/send-approval-email', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              applicationId: finalApp.id,
              appId: finalApp.id,
              toEmail: memberEmail,
              fullName: finalApp.fullName,
              salutation: finalApp.salutation,
              memberNumber: finalApp.memberNumber,
              applicationNumber: finalApp.applicationNumber,
              district: finalApp.district,
              professional: finalApp.professional,
            }),
          });
          const data = await resp.json().catch(() => ({}));
          if (resp.ok && (data.sent || data.alreadySent)) {
            setEmailDeliveryStatus('sent');
            setSubmittedApp((prev) =>
              prev && prev.id === finalApp.id ? { ...prev, welcomeEmailSent: true } : prev
            );
          } else {
            setEmailDeliveryStatus('skipped');
          }
        } catch (emailErr) {
          console.warn('Auto approval email delivery notice:', emailErr);
          setEmailDeliveryStatus('skipped');
        }
      })();
    } else {
      setEmailDeliveryStatus('idle');
    }

    // Reset Form
    setFullName('');
    setPhone('');
    setEmail('');
    setAddress('');
    setDistrict('');
    setTaluka('');
    setCenterName('');
    setFamilyMembers('');
    setHobby('');
    setEducation('');
    setProfessionalQualification('');
    setProfessional('');
    setPreferredWing('');
    setPhotoDataUrl('');
    setRawCropPhotoSrc('');
    setShowPhotoCropModal(false);
    setPhotoSizeKb(0);
    setIsOfficial(false);
    setOfficialDistrict('');
    setOfficialPost('');
    setOfficialTaluka('');
    setSelectedOfficialId('');
    setDeclarationAccepted(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const runTrackLookup = async (rawInput: string) => {
    const rawTrimmed = toEnglishDigits(rawInput.trim());
    const query = rawTrimmed.toLowerCase();
    if (!query) return;

    const queryDigits = query.replace(/\D/g, '');
    setIsTrackingStatus(true);
    setCardDownloadError('');
    setLastTrackedQuery(rawTrimmed);

    try {
      const isExactIdentifierQuery =
        queryDigits.length >= 10 ||
        /^ms[\/-]/i.test(rawTrimmed) ||
        /^app-/i.test(rawTrimmed);

      // Ensure official & leadership directories are hydrated so matching is always authoritative
      const [officialsList, leadersList] = await Promise.all([
        allOfficials.length > 0
          ? Promise.resolve(allOfficials)
          : fetchOfficials(false).then((list) => {
              if (list.length > 0) setAllOfficials(list);
              return list;
            }).catch(() => allOfficials),
        allLeaders.length > 0
          ? Promise.resolve(allLeaders)
          : fetchDynamicLeaders(false).then((list) => {
              if (list.length > 0) setAllLeaders(list);
              return list;
            }).catch(() => allLeaders),
      ]);

      let foundMember: MembershipApplication | null = null;

      // 1. Always check Firestore/MySQL targeted query first so admin-edited / deleted details are authoritative!
      if (onTrackRemote) {
        const foundRemote = await onTrackRemote(rawTrimmed);
        if (foundRemote) {
          foundMember = foundRemote;
        }
      }

      // 2. Fallback to local active records (handles partial Marathi name search or offline mode)
      if (!foundMember && (!onTrackRemote || !isExactIdentifierQuery)) {
        const localMatches = applications.filter((a) => {
          if (!isBlockingApplicationStatus(a.status)) return false;
          const appNoMatch = a.applicationNumber && a.applicationNumber.toLowerCase() === query;
          const memberNoMatch = a.memberNumber && a.memberNumber.toLowerCase() === query;
          const phoneClean = a.phone ? a.phone.replace(/\D/g, '') : '';
          const phoneMatch = queryDigits.length >= 6 && phoneClean.includes(queryDigits);
          const nameMatch = a.fullName && a.fullName.toLowerCase().includes(query);
          return appNoMatch || memberNoMatch || phoneMatch || nameMatch;
        });

        if (localMatches.length > 0) {
          foundMember = localMatches.find((m) => m.status === 'approved') || localMatches[0];
        }
      }

      // 3. Cross-check against all 3 official directories (राज्य पदाधिकारी, जिल्हा पदाधिकारी, जिल्हा कार्यकारिणी)
      const matchedOfficial = resolveOfficialIdCardForQuery({
        queryPhone: rawTrimmed,
        member: foundMember,
        allLeaders: leadersList,
        allOfficials: officialsList,
      });

      setTrackedOfficial(matchedOfficial);
      if (foundMember) {
        setSearchResult(foundMember);
      } else if (matchedOfficial) {
        setSearchResult(null);
      } else {
        setSearchResult('not_found');
      }
    } finally {
      setIsTrackingStatus(false);
    }
  };

  const handleTrackStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    await runTrackLookup(searchQuery);
  };

  // Direct High-Definition PDF Download for Approved Membership ID Card
  const handleDownloadApprovedCertificate = async (app: MembershipApplication) => {
    setIsDownloadingCert(true);
    setCardDownloadError('');
    try {
      await generateMembershipCertificatePdf(app);
    } catch (err: any) {
      setCardDownloadError('सदस्यत्व आय-कार्ड डाऊनलोड करताना त्रुटी आली: ' + (err?.message || 'कृपया पुन्हा प्रयत्न करा.'));
    } finally {
      setIsDownloadingCert(false);
    }
  };

  // Direct High-Definition PDF Download for Official ID Card (पदाधिकारी आय-कार्ड)
  const handleDownloadOfficialIdCard = async (official: OfficialIdCardData) => {
    setIsDownloadingOfficialCard(true);
    setCardDownloadError('');
    try {
      await generateOfficialIdCardPdf(official);
    } catch (err: any) {
      setCardDownloadError('पदाधिकारी आय-कार्ड डाऊनलोड करताना त्रुटी आली: ' + (err?.message || 'कृपया पुन्हा प्रयत्न करा.'));
    } finally {
      setIsDownloadingOfficialCard(false);
    }
  };

  return (
    <div className="mss-theme-canvas pt-2.5 pb-5 sm:pt-4 sm:pb-10 text-[#1E293B]">
      <div className="max-w-[1000px] mx-auto px-2 sm:px-4">
        {/* Institutional Page Masthead & Standard Portal Navigation Tabs */}
        <div className="mss-glossy-card border border-[#E2E8F0] rounded-2xl mb-3 sm:mb-5 overflow-hidden">
          <div className="mss-sapphire-showcase px-3.5 py-3 sm:px-6 sm:py-4">
            <span className="text-xs sm:text-sm font-bold text-[#C2410C] tracking-wide block mb-0.5">
              ऑनलाईन सभासदत्व कक्ष · डिजिटल आय-कार्ड
            </span>
            <h1 className="font-serifDevanagari text-xl sm:text-2xl font-extrabold text-[#1E293B] leading-snug">
              सदस्यत्व नोंदणी व अधिकृत सभासद यादी
            </h1>
          </div>

          {/* Standard Horizontal Portal Section Tabs */}
          <div className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-2 sm:px-6 py-1.5 flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => {
                setActiveJumpTab('directory');
                directorySectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className={`px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-bold rounded-lg border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeJumpTab === 'directory'
                  ? 'mss-btn-royal-blue'
                  : 'bg-white text-[#1E293B] border-[#E2E8F0] hover:bg-[#FFF7ED]'
              }`}
            >
              1. सदस्य यादी
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveJumpTab('track');
                trackSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className={`px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-bold rounded-lg border whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-all cursor-pointer ${
                activeJumpTab === 'track'
                  ? 'mss-btn-royal-blue'
                  : 'bg-white text-[#1E293B] border-[#E2E8F0] hover:bg-[#FFF7ED]'
              }`}
            >
              <Search className="w-3.5 h-3.5 shrink-0 text-[#1E40AF]" />
              <span>2. अर्जाची स्थिती तपासा</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveJumpTab('correction');
                correctionSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className={`px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-bold rounded-lg border whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-all cursor-pointer ${
                activeJumpTab === 'correction'
                  ? 'mss-btn-royal-blue'
                  : 'bg-white text-[#1E293B] border-[#E2E8F0] hover:bg-[#FFF7ED]'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-[#1E40AF]" />
              <span>3. सदस्याची माहिती दुरुस्त करा</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveJumpTab('register');
                formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="mss-btn-saffron px-3.5 sm:px-4 py-1.5 text-xs sm:text-sm font-extrabold rounded-lg whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer"
            >
              <UserCheck className="w-3.5 h-3.5 shrink-0 text-[#1E293B]" />
              <span>4. नवीन सदस्यत्व अर्ज</span>
            </button>
          </div>
        </div>

        {/* 1. अधिकृत नोंदणीकृत सदस्य यादी */}
        <div ref={directorySectionRef} className="scroll-mt-24">
          <RegisteredMembersDirectory
            applications={applications}
            registeredMembersCount={registeredMembersCount}
          />
        </div>

        {/* 2. अर्जाची स्थिती तपासा */}
        <div
          ref={trackSectionRef}
          className="scroll-mt-24 mss-glossy-card rounded-2xl border border-[#E2E8F0] mb-3.5 sm:mb-8 overflow-hidden"
        >
          <div className="mss-sapphire-showcase border-b-2 border-[#EA580C] px-3.5 py-3 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl mss-icon-amber flex items-center justify-center shrink-0">
                <Search className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <h3 className="font-serifDevanagari font-extrabold text-base sm:text-xl text-[#1E293B] leading-tight tracking-tight">
                अर्जाची स्थिती तपासा व आय-कार्ड मिळवा
              </h3>
            </div>
            <span className="text-xs sm:text-sm font-semibold text-[#C2410C] bg-white/85 border border-[#E2E8F0] px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-lg self-start sm:self-auto">
              मोबाईल क्र. · सदस्य क्र. · अर्ज क्र.
            </span>
          </div>

          <div className="p-3 sm:p-6 bg-[#F8FAFC]/90">
            <div className="flex flex-col gap-2 sm:gap-3">
              <p className="text-[14.5px] sm:text-base text-[#1E293B] font-bold leading-relaxed">
                आपला 10 अंकी मोबाईल नंबर, सदस्य क्रमांक किंवा अर्ज संदर्भ क्रमांक खालील रकान्यात प्रविष्ट करा:
              </p>

              <form onSubmit={handleTrackStatus} className="flex flex-col sm:flex-row gap-2 w-full">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[#1E40AF] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="उदा. 9876543210 किंवा MS/2026/..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full text-[14.5px] sm:text-base text-[#1E293B] bg-white border border-[#E2E8F0] focus:border-[#1E40AF] rounded-xl pl-9 pr-3 py-2.5 sm:pl-10 sm:pr-4 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isTrackingStatus}
                  className="mss-btn-royal-blue disabled:opacity-70 text-[14.5px] sm:text-base font-bold px-5 py-2.5 sm:px-6 rounded-xl shrink-0 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Search className="w-4 h-4 text-[#FBBF24]" />
                  <span>{isTrackingStatus ? 'तपासत आहे...' : 'स्थिती तपासा'}</span>
                </button>
              </form>
            </div>

          {cardDownloadError && (
            <div className="mt-3 p-3 mss-glossy-amber border border-[#F4DFB4] text-[#C2410C] text-sm font-medium rounded-xl flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{cardDownloadError}</span>
            </div>
          )}

          {/* Search Result Card (Membership Record — with Official ID Card option strictly if matched as an official) */}
          {searchResult && searchResult !== 'not_found' && (
            <div className={`mt-4 p-4 sm:p-5 rounded-2xl border ${
              searchResult.status === 'approved'
                ? 'mss-glossy-emerald border-[#A7F3D0]'
                : 'mss-glossy-amber border-[#F4DFB4]'
            }`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E2E8F0]">
                <div className="flex items-center gap-3">
                  {searchResult.photo || trackedOfficial?.photo ? (
                    <img
                      src={searchResult.photo || trackedOfficial?.photo}
                      alt={searchResult.fullName}
                      className="w-12 h-14 object-cover rounded-lg border border-[#E2E8F0] shrink-0"
                    />
                  ) : (
                    <div className="w-12 h-14 bg-white rounded-lg border border-[#E2E8F0] flex items-center justify-center text-[#1E40AF] shrink-0">
                      <ImageIcon className="w-5 h-5" />
                    </div>
                  )}
                  <div>
                    <span className="font-serifDevanagari font-bold text-[#1E293B] text-lg sm:text-xl block">
                      {searchResult.salutation} {searchResult.fullName}
                    </span>
                    <span className="text-sm text-[#64748B]">
                      जिल्हा: <strong className="text-[#1E293B]">{searchResult.district}</strong>
                      {searchResult.taluka && ` · तालुका: ${searchResult.taluka}`}
                      {searchResult.centerName && ` · केंद्र: ${searchResult.centerName}`}
                      {searchResult.professional && ` · संवर्ग: ${normalizeOfficialCadre(searchResult.professional)}`}
                    </span>
                  </div>
                </div>

                <span
                  className={`px-2.5 py-1 rounded-lg text-xs sm:text-sm font-semibold self-start sm:self-auto border ${
                    searchResult.status === 'approved'
                      ? 'bg-[#10945D] text-white border-[#065F46]'
                      : 'bg-white text-[#C2410C] border-[#F4DFB4]'
                  }`}
                >
                  {searchResult.status === 'approved' ? 'मंजूर (Approved)' : 'प्रलंबित (Pending)'}
                </span>
              </div>

              {/* Approved View with Direct PDF Download(s) */}
              {searchResult.status === 'approved' ? (
                <div className="mt-4 space-y-3">
                  <div className="flex items-center gap-2 text-[#065F46] text-sm sm:text-base font-semibold">
                    <CheckCircle2 className="w-4 h-4 text-[#10945D] shrink-0" />
                    <span>अभिनंदन, आपले आजीवन सदस्यत्व मंजूर करण्यात आले आहे.</span>
                  </div>

                  <div className="bg-white/95 p-3.5 sm:p-4 rounded-xl border border-[#E2E8F0] text-sm text-[#334155] space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <span className="text-[#64748B] block text-xs sm:text-sm">अधिकृत आजीवन सदस्य क्रमांक:</span>
                        <strong className="text-base sm:text-lg text-[#1E40AF] font-mono tabular-nums">
                          {searchResult.memberNumber || 'MS/2026/MAHA/0001'}
                        </strong>
                      </div>

                      {trackedOfficial && (
                        <div className="mss-glossy-blue border border-[#E2E8F0] rounded-xl px-3 py-1.5">
                          <span className="text-[#1E40AF] block text-xs font-semibold">
                            संघटनेतील अधिकृत पद ({trackedOfficial.jurisdictionSubtitle}):
                          </span>
                          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 mt-0.5">
                            <strong className="text-sm sm:text-base text-[#1E293B] font-bold">
                              {trackedOfficial.designationTitle}
                            </strong>
                            <span className="text-xs sm:text-sm text-[#334155]">
                              नियुक्ती क्र.:{' '}
                              <strong className="font-mono tabular-nums text-[#C2410C]">
                                {trackedOfficial.appointmentNumber}
                              </strong>
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 pt-2 border-t border-[#E2E8F0]">
                      <button
                        type="button"
                        onClick={() => handleDownloadApprovedCertificate(searchResult)}
                        disabled={isDownloadingCert}
                        className="mss-btn-saffron font-bold text-sm px-4 py-2.5 rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                      >
                        <Download className={`w-4 h-4 shrink-0 ${isDownloadingCert ? 'animate-spin' : ''}`} />
                        <span>
                          {isDownloadingCert
                            ? 'सदस्यत्व आय-कार्ड तयार होत आहे...'
                            : trackedOfficial
                            ? 'सदस्यत्व आय-कार्ड डाऊनलोड (PDF)'
                            : 'अधिकृत आय-कार्ड डाऊनलोड (PDF)'}
                        </span>
                      </button>

                      {trackedOfficial && (
                        <button
                          type="button"
                          onClick={() => handleDownloadOfficialIdCard(trackedOfficial)}
                          disabled={isDownloadingOfficialCard}
                          className="mss-btn-royal-blue font-semibold text-sm px-4 py-2.5 rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                        >
                          <Award className={`w-4 h-4 text-[#FBBF24] shrink-0 ${isDownloadingOfficialCard ? 'animate-spin' : ''}`} />
                          <span>
                            {isDownloadingOfficialCard
                              ? 'पदाधिकारी आय-कार्ड तयार होत आहे...'
                              : 'पदाधिकारी आय-कार्ड डाऊनलोड (PDF)'}
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-3 space-y-3">
                  <div className="text-sm sm:text-base text-[#1E293B] font-medium bg-white/95 p-3 rounded-xl border border-[#F4DFB4] leading-relaxed">
                    आपला अर्ज जतन आहे, परंतु <strong>₹5,000</strong> सदस्यत्व शुल्क अद्याप प्रलंबित आहे. पेमेंट पूर्ण करताच आपले सदस्यत्व आय-कार्ड उपलब्ध होईल.
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setPendingApp(searchResult as MembershipApplication);
                        setShowPaymentModal(true);
                        handleStartRazorpayCheckout(searchResult as MembershipApplication);
                      }}
                      disabled={isRazorpayLoading}
                      className="mss-btn-saffron disabled:opacity-60 text-sm font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 cursor-pointer"
                    >
                      <CreditCard className="w-4 h-4" />
                      <span>{isRazorpayLoading ? 'पेमेंट खिडकी उघडत आहे...' : 'Razorpay ने ₹5,000 भरा'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPendingApp(searchResult as MembershipApplication);
                        setShowPaymentModal(true);
                      }}
                      className="bg-white hover:bg-[#FFF7ED] text-[#1E293B] border border-[#E2E8F0] text-sm font-semibold px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#10945D]" />
                      <span>पेमेंट पर्याय व स्थिती तपासा</span>
                    </button>
                  </div>

                  {/* If pending member is also an official, allow downloading their Official ID Card immediately */}
                  {trackedOfficial && (
                    <div className="bg-white/95 border border-[#E2E8F0] rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="text-sm text-[#1E293B]">
                        <span className="text-xs font-bold text-[#1E40AF] block">
                          अधिकृत पदाधिकारी नोंद आढळली ({trackedOfficial.jurisdictionSubtitle})
                        </span>
                        <strong className="text-base text-[#1E293B]">{trackedOfficial.designationTitle}</strong>
                        <span className="mx-2 text-[#E2E8F0]">·</span>
                        <span>
                          नियुक्ती क्र.: <strong className="font-mono tabular-nums text-[#C2410C]">{trackedOfficial.appointmentNumber}</strong>
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDownloadOfficialIdCard(trackedOfficial)}
                        disabled={isDownloadingOfficialCard}
                        className="mss-btn-royal-blue font-semibold text-sm px-4 py-2.5 rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer shrink-0"
                      >
                        <Award className={`w-4 h-4 text-[#FBBF24] shrink-0 ${isDownloadingOfficialCard ? 'animate-spin' : ''}`} />
                        <span>
                          {isDownloadingOfficialCard
                            ? 'पदाधिकारी आय-कार्ड तयार होत आहे...'
                            : 'पदाधिकारी आय-कार्ड डाऊनलोड (PDF)'}
                        </span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Direct Official Result Card */}
          {!searchResult && trackedOfficial && (
            <div className="mt-4 p-4 sm:p-5 rounded-2xl border border-[#E2E8F0] mss-glossy-card">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E2E8F0]">
                <div className="flex items-center gap-3">
                  {trackedOfficial.photo ? (
                    <img
                      src={trackedOfficial.photo}
                      alt={trackedOfficial.displayName}
                      className="w-12 h-14 object-cover rounded-lg border border-[#E2E8F0] shrink-0"
                    />
                  ) : (
                    <div className="w-12 h-14 bg-[#F8FAFC] rounded-lg border border-[#E2E8F0] flex items-center justify-center text-[#1E40AF] shrink-0">
                      <ImageIcon className="w-5 h-5" />
                    </div>
                  )}
                  <div>
                    <span className="font-serifDevanagari font-bold text-[#1E293B] text-lg sm:text-xl block">
                      {trackedOfficial.displayName}
                    </span>
                    <span className="text-sm text-[#334155]">
                      पद: <strong className="text-[#1E40AF]">{trackedOfficial.designationTitle}</strong>
                      {' · '}
                      <strong>{trackedOfficial.jurisdictionSubtitle}</strong>
                    </span>
                  </div>
                </div>

                <span className="px-2.5 py-1 rounded-lg text-xs sm:text-sm font-bold self-start sm:self-auto mss-sapphire-showcase text-[#1E293B]">
                  अधिकृत पदाधिकारी
                </span>
              </div>

              <div className="mt-4 mss-glossy-blue p-3.5 sm:p-4 rounded-xl border border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <span className="text-[#64748B] block text-xs sm:text-sm">नियुक्ती क्रमांक:</span>
                  <strong className="text-base sm:text-lg text-[#1E40AF] font-mono tabular-nums">
                    {trackedOfficial.appointmentNumber}
                  </strong>
                  <p className="text-xs text-[#64748B] pt-1">
                    टीप: आपली आजीवन सदस्यत्व नोंद अद्याप पूर्ण नसेल, तर खालील फॉर्ममधून नोंदणी करता येईल.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleDownloadOfficialIdCard(trackedOfficial)}
                  disabled={isDownloadingOfficialCard}
                  className="mss-btn-royal-blue font-semibold text-sm px-4 py-2.5 rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer shrink-0"
                >
                  <Award className={`w-4 h-4 text-[#FBBF24] shrink-0 ${isDownloadingOfficialCard ? 'animate-spin' : ''}`} />
                  <span>
                    {isDownloadingOfficialCard
                      ? 'पदाधिकारी आय-कार्ड तयार होत आहे...'
                      : 'पदाधिकारी आय-कार्ड डाऊनलोड (PDF)'}
                  </span>
                </button>
              </div>
            </div>
          )}

          {searchResult === 'not_found' && !trackedOfficial && (
            <div className="mt-4 p-3.5 mss-glossy-amber border border-[#F4DFB4] text-[#C2410C] text-sm font-medium rounded-xl flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>कोणताही अर्ज आढळला नाही. कृपया अचूक 10 अंकी मोबाईल नंबर, सदस्य क्रमांक किंवा अर्ज क्रमांक तपासून पुन्हा प्रयत्न करा.</span>
            </div>
          )}
          </div>
        </div>

        {/* 3. सदस्याची माहिती दुरुस्त करा */}
        <section
          ref={correctionSectionRef}
          aria-labelledby="member-correction-heading"
          className="scroll-mt-24 mss-glossy-card rounded-2xl border border-[#E2E8F0] mb-3.5 sm:mb-7 overflow-hidden"
        >
          <div className="mss-sapphire-showcase border-b-2 border-[#EA580C] px-3 py-2.5 sm:px-5 sm:py-4 flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl mss-icon-blue flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <h3
              id="member-correction-heading"
              className="font-serifDevanagari font-extrabold text-base sm:text-xl text-[#1E293B] leading-tight tracking-tight"
            >
              सदस्याची माहिती दुरुस्त करा
            </h3>
          </div>

          <div className="p-3 sm:p-6 bg-[#F8FAFC]/75">
            <div className="flex flex-col gap-2 sm:gap-3">
              <p className="text-sm sm:text-base text-[#1E293B] font-bold leading-relaxed">
                आपला नोंदणीकृत 10 अंकी मोबाईल नंबर आणि अचूक ई-मेल आयडी खालील रकान्यात प्रविष्ट करा:
              </p>

              <form
                onSubmit={handleVerifyMemberForCorrection}
                className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-2.5 w-full"
              >
                <div className="relative sm:col-span-4">
                  <Phone className="w-4 h-4 text-[#1E40AF] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="correction-verify-phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    aria-label="नोंदणीकृत 10 अंकी मोबाईल नंबर"
                    placeholder="10 अंकी मोबाईल नंबर"
                    value={correctionPhone}
                    onChange={(e) => {
                      setCorrectionPhone(
                        toEnglishDigits(e.target.value).replace(/[^\d]/g, '').slice(0, 10)
                      );
                      if (correctionError) setCorrectionError('');
                      if (correctionNotice) setCorrectionNotice('');
                    }}
                    className="w-full text-sm sm:text-base font-mono tabular-nums text-[#1E293B] bg-white border border-[#E2E8F0] focus:border-[#1E40AF] rounded-xl pl-9 pr-3 py-2 sm:pl-10 sm:pr-3.5 sm:py-2.5 focus:outline-none"
                  />
                </div>

                <div className="relative sm:col-span-5">
                  <Mail className="w-4 h-4 text-[#1E40AF] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="correction-verify-email"
                    type="email"
                    maxLength={180}
                    aria-label="नोंदणीकृत अचूक ई-मेल आयडी"
                    placeholder="अचूक ई-मेल आयडी (उदा. name@gmail.com)"
                    value={correctionEmail}
                    onChange={(e) => {
                      setCorrectionEmail(e.target.value);
                      if (correctionError) setCorrectionError('');
                      if (correctionNotice) setCorrectionNotice('');
                    }}
                    className="w-full text-sm sm:text-base text-[#1E293B] bg-white border border-[#E2E8F0] focus:border-[#1E40AF] rounded-xl pl-9 pr-3 py-2 sm:pl-10 sm:pr-3.5 sm:py-2.5 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isVerifyingCorrection}
                  className="sm:col-span-3 mss-btn-royal-blue disabled:opacity-70 text-sm sm:text-base font-bold px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4 text-[#FBBF24] shrink-0" />
                  <span>{isVerifyingCorrection ? 'तपासत आहे...' : 'माहिती दुरुस्त करा'}</span>
                </button>
              </form>
            </div>

            {correctionError && (
              <div
                role="alert"
                className="mt-2.5 p-2.5 sm:p-3.5 mss-glossy-amber border border-[#F4DFB4] text-[#C2410C] text-sm font-semibold rounded-xl flex items-start gap-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#C2410C]" />
                <span>{correctionError}</span>
              </div>
            )}

            {correctionNotice && (
              <div
                role="status"
                className="mt-2.5 p-2.5 sm:p-3.5 mss-glossy-blue border border-[#E2E8F0] text-[#1E293B] text-sm font-semibold rounded-xl flex items-start gap-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#1E40AF]" />
                <span>{correctionNotice}</span>
              </div>
            )}
          </div>
        </section>

        {/* 3. नवीन सदस्यत्व नोंदणी अर्ज Header */}
        <div ref={formSectionRef} className="mss-sapphire-showcase border-b-2 border-[#EA580C] rounded-2xl p-3.5 sm:p-5 mb-3 sm:mb-5 shadow-sm">
          <h2 className="font-serifDevanagari text-lg sm:text-2xl font-bold text-[#1E293B]">
            नवीन आजीवन सदस्यत्व नोंदणी अर्ज
          </h2>
          <p className="text-sm sm:text-base text-[#334155] mt-1 leading-relaxed">
            मराठा सेवा संघ महाराष्ट्र राज्यचे अधिकृत आजीवन सभासदत्व मिळवण्यासाठी खालील सर्व आवश्यक माहिती अचूक भरा.
          </p>
        </div>

        {/* Main Application Form */}
        <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-5">
          {formAlert && (
            <div className="p-2.5 sm:p-3.5 mss-glossy-amber border border-[#F4DFB4] text-[#C2410C] text-sm rounded-xl flex items-center gap-2 font-medium">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{formAlert}</span>
            </div>
          )}

          {/* Section 1: Personal Details & Passport Photo Upload with Live Preview */}
          <div className="mss-glossy-card rounded-2xl border border-[#E2E8F0] p-3 sm:p-6 space-y-3 sm:space-y-4">
            <h2 className="font-serifDevanagari text-lg sm:text-xl font-bold text-[#1E293B] pb-2 border-b border-[#E2E8F0]">
              1. वैयक्तिक माहिती व पासपोर्ट फोटो
            </h2>

            {/* Marathi Language Notice */}
            <div className="mss-glossy-blue border border-[#E2E8F0] px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl text-sm sm:text-base text-[#1E293B] leading-relaxed">
              <strong>सूचना:</strong> अर्जातील वैयक्तिक माहिती (नाव, पत्ता, कार्यक्षेत्र / गाव व छंद) <strong>फक्त मराठी भाषेतच</strong> भरावी.
            </div>

            {/* Passport Photo Upload, Interactive Crop & Live Sample ID Card Preview Section */}
            <div className="mss-glossy-blue border border-[#E2E8F0] rounded-2xl p-3 sm:p-5 space-y-3 sm:space-y-4">
              <div>
                <label className="font-bold text-[#1E293B] block mb-0.5 sm:mb-1 text-sm sm:text-base">
                  पासपोर्ट फोटो अपलोड व सेट करा <span className="text-[#C2410C]">*</span>
                </label>
                <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                  फोटो निवडताच स्क्रीनवर क्रॉप चौकट उघडेल. चेहरा मध्यभागी सेट करून पक्का करा; खालील नमुना आय-कार्डवर आपला फोटो जसाच्या तसा कसा दिसेल हे लगेच पाहता येईल.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 items-center">
                {/* Left: File Upload & Re-crop Controls */}
                <div className="lg:col-span-5 space-y-2">
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-[#E2E8F0] hover:border-[#1E40AF] bg-white rounded-xl p-3 sm:p-4 text-center cursor-pointer transition-colors"
                  >
                    <Upload className="w-6 h-6 sm:w-7 sm:h-7 text-[#1E40AF] mx-auto mb-1" />
                    <p className="text-sm font-bold text-[#1E293B]">
                      {photoDataUrl ? 'दुसरा फोटो निवडण्यासाठी क्लिक करा' : 'फोटो निवडण्यासाठी येथे क्लिक करा'}
                    </p>
                    <p className="text-xs text-[#64748B] mt-0.5">
                      JPG / PNG · निवडल्यावर चेहरा क्रॉप करता येईल
                    </p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoSelect}
                      className="hidden"
                    />
                  </div>

                  {photoDataUrl && (
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          if (!rawCropPhotoSrc) setRawCropPhotoSrc(photoDataUrl);
                          setShowPhotoCropModal(true);
                        }}
                        className="flex-1 min-h-[38px] px-3 py-1.5 rounded-xl mss-btn-royal-blue text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Crop className="w-3.5 h-3.5 text-[#FBBF24]" />
                        <span>फोटो पुन्हा अ‍ॅडजस्ट करा</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="min-h-[38px] px-3 py-1.5 rounded-xl bg-white hover:bg-[#FFF7ED] border border-[#E2E8F0] text-[#1E293B] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <Upload className="w-3.5 h-3.5 text-[#1E40AF]" />
                        <span>बदला</span>
                      </button>
                    </div>
                  )}

                  {isUploadingPhoto && (
                    <p className="text-xs sm:text-sm text-[#1E293B] font-semibold">
                      फोटो प्रक्रिया सुरू आहे...
                    </p>
                  )}
                  {photoError && (
                    <p className="text-xs sm:text-sm text-[#C2410C] font-semibold">
                      {photoError}
                    </p>
                  )}
                  {photoSizeKb > 0 && !photoError && !isUploadingPhoto && (
                    <p className="text-xs sm:text-sm text-[#10945D] font-semibold flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" />
                      फोटो सेट झाला (आकार: {photoSizeKb} KB)
                    </p>
                  )}
                </div>

                {/* Right: Live Mini Sample ID Card Preview (Matches Real PDF Layout & Photo Ratio) */}
                <div className="lg:col-span-7 flex flex-col items-center">
                  <div className="w-full max-w-[390px] rounded-xl overflow-hidden shadow-md border border-slate-300 bg-white select-none">
                    {/* Top Navy Header */}
                    <div className="bg-gradient-to-r from-[#09244f] via-[#133875] to-[#0b2559] px-2.5 py-2 border-b-[2.5px] border-[#d4af37] flex items-center gap-2">
                      <img
                        src={resolvePublicUrl('/mss-logo.svg')}
                        alt="मराठा सेवा संघ मानचिन्ह"
                        className="w-9 h-9 rounded-lg border-2 border-[#eab308] bg-[#F8D200] object-contain shrink-0"
                      />
                      <div className="flex-1 text-center leading-tight pr-2">
                        <div className="text-[9px] font-bold text-amber-300">बहुजन हिताय · बहुजन सुखाय</div>
                        <div className="font-serifDevanagari text-[13px] sm:text-sm font-black text-white">
                          मराठा सेवा संघ महाराष्ट्र राज्य
                        </div>
                        <div className="text-[8px] text-slate-200 font-semibold">
                          नोंदणी क्र. महाराष्ट्र - 3038 - अकोला | एफ-2238
                        </div>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-2.5 sm:p-3 bg-gradient-to-b from-white to-slate-50/70">
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <div className="flex-1 text-center pl-14">
                          <span className="font-serifDevanagari text-[11px] sm:text-xs font-extrabold text-slate-800">
                            आजीवन सदस्य
                          </span>
                        </div>
                        <div className="text-right leading-none shrink-0">
                          <span className="block text-[8px] font-bold text-slate-600">सदस्य क्र:</span>
                          <span className="block text-[9px] font-mono font-black text-[#091e42]">
                            MSS/2026/XXXX
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 sm:gap-3">
                        {/* Exact ID Card Golden-Bordered Passport Photo Ratio (154:189 ≈ 360:440) */}
                        <div
                          onClick={() => {
                            if (photoDataUrl) {
                              if (!rawCropPhotoSrc) setRawCropPhotoSrc(photoDataUrl);
                              setShowPhotoCropModal(true);
                            } else {
                              fileInputRef.current?.click();
                            }
                          }}
                          title={photoDataUrl ? 'फोटो पुन्हा अ‍ॅडजस्ट करा' : 'फोटो अपलोड करा'}
                          className="w-[74px] sm:w-[82px] aspect-[360/440] rounded-lg border-[2.5px] border-[#d4af37] bg-slate-100 overflow-hidden shrink-0 flex items-center justify-center shadow-xs cursor-pointer relative group"
                        >
                          {photoDataUrl ? (
                            <img
                              src={photoDataUrl}
                              alt="आय-कार्ड फोटो पूर्वावलोकन"
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="text-center p-1 text-slate-400">
                              <ImageIcon className="w-5 h-5 mx-auto mb-0.5 opacity-60" />
                              <span className="text-[9px] block leading-tight font-bold">
                                आपला फोटो
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Live Member Details */}
                        <div className="flex-1 min-w-0 space-y-0.5 text-[10px] sm:text-[11px] leading-snug">
                          <div className="font-serifDevanagari font-black text-[#b91c1c] text-xs sm:text-[13px] truncate">
                            {fullName.trim()
                              ? `${salutation} ${fullName.trim()}`
                              : `${salutation} आपले संपूर्ण नाव`}
                          </div>
                          <div className="font-bold text-slate-800 truncate">
                            पद / कक्ष: {professional || 'मराठा सेवा संघ सभासद'}
                          </div>
                          <div className="font-bold text-slate-800 truncate">
                            कार्यक्षेत्र:{' '}
                            {district
                              ? taluka
                                ? `${district} (ता. ${taluka})`
                                : district
                              : 'जिल्हा (ता. तालुका)'}
                          </div>
                          <div className="font-bold text-slate-800 truncate">
                            मोबाईल:{' '}
                            <span className="font-mono">
                              {toEnglishDigits(phone).replace(/\D/g, '') || '98XXXXXXXX'}
                            </span>
                          </div>
                        </div>

                        {/* Mini QR Placeholder */}
                        <div className="hidden xs:flex sm:flex flex-col items-center shrink-0">
                          <div className="w-11 h-11 rounded border border-slate-300 bg-white flex items-center justify-center text-[8px] font-mono font-bold text-slate-400">
                            QR
                          </div>
                          <span className="text-[7px] font-bold text-slate-600 mt-1">
                            शि. पुरुषोत्तमजी खेडेकर
                          </span>
                        </div>
                      </div>

                      <div className="mt-2 pt-1 border-t border-slate-200/80 flex items-center justify-between text-[8px] sm:text-[9px] font-extrabold">
                        <span className="text-[#991b1b]">आजीवन डिजिटल आय-कार्ड (नमुना)</span>
                        <span className="text-[#0b2559]">संस्थापक अध्यक्ष स्वाक्षरी</span>
                      </div>
                    </div>

                    {/* Bottom Gold + Navy Strip */}
                    <div className="h-2.5 bg-gradient-to-r from-[#09244f] via-[#133875] to-[#0b2559] border-t-2 border-[#d4af37]" />
                  </div>
                  <span className="text-[11px] sm:text-xs font-semibold text-slate-600 mt-1.5 text-center">
                    आय-कार्डवर आपला फोटो असा दिसेल (चेहरा स्पष्ट दिसत असल्याची खात्री करा)
                  </span>
                </div>
              </div>
            </div>

            {showPhotoCropModal && rawCropPhotoSrc && (
              <PassportPhotoCropperModal
                imageSrc={rawCropPhotoSrc}
                language="mr"
                onCancel={() => setShowPhotoCropModal(false)}
                onConfirm={(croppedFile) => handleConfirmCroppedPhoto(croppedFile)}
              />
            )}

            {/* Personal Details Inputs with Strict Marathi Guidance */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4 text-sm sm:text-base pt-1 sm:pt-2">
              <div>
                <label className="font-bold text-[#1E293B] block mb-1">
                  पद / आदरार्थी (Salutation) <span className="text-[#C2410C]">*</span>
                </label>
                <select
                  value={salutation}
                  onChange={(e) => setSalutation(e.target.value)}
                  required
                  className="w-full p-2 sm:p-2.5 bg-white border border-[#E2E8F0] rounded-xl text-[#1E293B] focus:outline-none focus:border-[#1E40AF]"
                >
                  <option value="श्री">श्री</option>
                  <option value="सौ">सौ</option>
                  <option value="श्रीमती">श्रीमती</option>
                  <option value="कुमारी">कुमारी</option>
                  <option value="डॉ">डॉ</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-[#1E293B] block mb-1">
                  संपूर्ण नाव (प्रथम, मधले, आडनाव) <span className="text-[#C2410C]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full p-2.5 bg-white border border-[#E2E8F0] focus:border-[#1E40AF] rounded-xl text-[#1E293B] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="font-bold text-[#1E293B] block mb-1">
                  WhatsApp मोबाईल नंबर <span className="text-[#C2410C]">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => {
                    const clean = toEnglishDigits(e.target.value).replace(/\D/g, '').slice(0, 10);
                    setPhone(clean);
                  }}
                  className="w-full p-2.5 bg-white border border-[#E2E8F0] rounded-xl text-[#1E293B] focus:outline-none focus:border-[#1E40AF]"
                />
              </div>

              <div>
                <label className="font-bold text-[#1E293B] block mb-1">
                  ई-मेल पत्ता (Email) <span className="text-[#C2410C]">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-2.5 bg-white border border-[#E2E8F0] rounded-xl text-[#1E293B] focus:outline-none focus:border-[#1E40AF]"
                />
                <p className="text-xs sm:text-sm text-[#64748B] mt-1">
                  सदस्यत्व मंजूर झाल्यावर आपले अधिकृत सदस्य क्रमांक व अभिनंदन संदेश थेट या ई-मेलवर पाठवला जाईल.
                </p>
              </div>

              <div>
                <label className="font-bold text-[#1E293B] block mb-1">
                  सध्या आपण कार्यरत असणारा जिल्हा निवडा <span className="text-[#C2410C]">*</span>
                </label>
                <select
                  value={district}
                  onChange={(e) => {
                    setDistrict(e.target.value);
                    setTaluka('');
                    setCenterName('');
                  }}
                  required
                  className="w-full p-2.5 bg-white border border-[#E2E8F0] rounded-xl text-[#1E293B] focus:outline-none focus:border-[#1E40AF]"
                >
                  <option value="">-- सध्या आपण कार्यरत असणारा जिल्हा निवडा --</option>
                  {MAHARASHTRA_DISTRICTS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-bold text-[#1E293B] block mb-1">
                  सध्या आपण कार्यरत असलेला तालुका निवडा <span className="text-[#C2410C]">*</span>
                </label>
                <select
                  value={taluka}
                  onChange={(e) => setTaluka(e.target.value)}
                  required
                  disabled={!district}
                  className="w-full p-2.5 bg-white border border-[#E2E8F0] rounded-xl focus:outline-none focus:border-[#1E40AF] disabled:bg-[#F8FAFC] disabled:cursor-not-allowed font-medium text-[#1E293B]"
                >
                  <option value="">{district ? '-- सध्या आपण कार्यरत असलेला तालुका निवडा --' : '-- आधी जिल्हा निवडा --'}</option>
                  {availableTalukas.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              {/* तालुका निवडल्यास कार्यक्षेत्र / गाव प्रविष्ट करण्याचा बॉक्स */}
              {taluka && (
                <div className="sm:col-span-2 mss-glossy-blue p-4 rounded-xl border border-[#E2E8F0] space-y-1.5">
                  <label className="font-bold text-[#1E293B] block text-sm sm:text-base">
                    कार्यक्षेत्र / गाव / शाखा नाव लिहा <span className="text-[#C2410C]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={centerName}
                    onChange={(e) => setCenterName(e.target.value)}
                    className="w-full p-2.5 bg-white border border-[#E2E8F0] focus:border-[#1E40AF] rounded-xl focus:outline-none text-sm sm:text-base font-semibold text-[#1E293B]"
                  />
                  <p className="text-xs sm:text-sm text-[#64748B]">
                    आपण ज्या गाव / शहर / मराठा सेवा संघ शाखेत कार्यरत आहात त्याचे नाव मराठीत प्रविष्ट करा.
                  </p>
                </div>
              )}

              <div>
                <label className="font-bold text-[#1E293B] block mb-1">
                  कुटुंबातील एकूण सदस्य
                </label>
                <input
                  type="number"
                  min="1"
                  value={familyMembers}
                  onChange={(e) => setFamilyMembers(e.target.value)}
                  className="w-full p-2.5 bg-white border border-[#E2E8F0] rounded-xl text-[#1E293B] focus:outline-none focus:border-[#1E40AF]"
                />
              </div>

              <div>
                <label className="font-bold text-[#1E293B] block mb-1">
                  छंद / विशेष आवड
                </label>
                <input
                  type="text"
                  value={hobby}
                  onChange={(e) => setHobby(e.target.value)}
                  className="w-full p-2.5 bg-white border border-[#E2E8F0] focus:border-[#1E40AF] rounded-xl text-[#1E293B] focus:outline-none transition-colors"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="font-bold text-[#1E293B] block mb-1">
                  पूर्ण निवासी व कार्यालयीन पत्ता / कार्यक्षेत्र <span className="text-[#C2410C]">*</span>
                </label>
                <textarea
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full p-2.5 bg-white border border-[#E2E8F0] focus:border-[#1E40AF] rounded-xl text-[#1E293B] focus:outline-none transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Educational & Professional Qualifications */}
          <div className="mss-glossy-card rounded-2xl border border-[#E2E8F0] border-t-4 border-t-[#EA580C] p-3 sm:p-6 space-y-3 sm:space-y-4">
            <h2 className="font-serifDevanagari text-lg sm:text-xl font-bold text-[#1E293B] pb-2 border-b border-[#E2E8F0]">
              2. शैक्षणिक व व्यावसायिक माहिती
            </h2>

            <div className="space-y-2.5 sm:space-y-4 text-sm sm:text-base">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4">
                {/* 1. शैक्षणिक पात्रता */}
                <div>
                  <label className="font-bold text-[#1E293B] block mb-1">
                    शैक्षणिक पात्रता <span className="text-[#C2410C]">*</span>
                  </label>
                  <select
                    value={education}
                    onChange={(e) => setEducation(e.target.value)}
                    required
                    className="w-full p-2 sm:p-2.5 bg-white border border-[#E2E8F0] rounded-xl text-[#1E293B] focus:outline-none focus:border-[#1E40AF]"
                  >
                    <option value="">शैक्षणिक पात्रता निवडा</option>
                    <option value="बारावी (12th)">बारावी (12th)</option>
                    <option value="पदविका (Diploma)">पदविका (Diploma)</option>
                    <option value="पदवी (B.A. / B.Sc. / B.Com.)">पदवी (B.A. / B.Sc. / B.Com.)</option>
                    <option value="पदव्युत्तर पदवी (M.A. / M.Sc. / M.Com.)">पदव्युत्तर पदवी (M.A. / M.Sc. / M.Com.)</option>
                    <option value="एम.फिल. (M.Phil.)">एम.फिल. (M.Phil.)</option>
                    <option value="पीएच.डी. (Ph.D.)">पीएच.डी. (Ph.D.)</option>
                    <option value="इतर शिक्षण क्षेत्रातील पात्रता">इतर शिक्षण क्षेत्रातील पात्रता</option>
                  </select>
                </div>

                {/* 2. व्यवसाय / क्षेत्र */}
                <div>
                  <label className="font-bold text-[#1E293B] block mb-1">
                    व्यवसाय / कार्यक्षेत्र <span className="text-[#C2410C]">*</span>
                  </label>
                  <select
                    value={professionalQualification}
                    onChange={(e) => setProfessionalQualification(e.target.value)}
                    required
                    className="w-full p-2.5 bg-white border border-[#E2E8F0] rounded-xl text-[#1E293B] focus:outline-none focus:border-[#1E40AF]"
                  >
                    <option value="">व्यवसाय / कार्यक्षेत्र निवडा</option>
                    {TEACHER_PROFESSIONAL_QUALIFICATIONS.map((qual) => (
                      <option key={qual} value={qual}>
                        {qual}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* 3. संबंधित कक्ष / सभासद संवर्ग */}
              <div className="space-y-3">
                <div>
                  <label className="font-bold text-[#1E293B] block mb-1">
                    संबंधित कक्ष / सभासद संवर्ग <span className="text-[#C2410C]">*</span>
                  </label>
                  <select
                    value={professional}
                    onChange={(e) => setProfessional(e.target.value)}
                    required
                    className="w-full p-2.5 bg-white border border-[#CBD5E1] rounded-xl text-[#1E293B] focus:outline-none focus:border-[#EA580C]"
                  >
                    <option value="">संबंधित कक्ष / संवर्ग निवडा</option>
                    {OFFICIAL_CADRES.map((cadre) => (
                      <option key={cadre} value={cadre}>
                        {cadre}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-bold text-[#1E293B] block mb-1">
                    आवडता विशेष कक्ष (33 कक्षांमधून निवडा — ऐच्छिक)
                  </label>
                  <select
                    value={preferredWing}
                    onChange={(e) => setPreferredWing(e.target.value)}
                    className="w-full p-2.5 bg-white border border-[#CBD5E1] rounded-xl text-[#1E293B] focus:outline-none focus:border-[#1E40AF]"
                  >
                    <option value="">-- सहभागी होण्यासाठी आवडता कक्ष निवडा (ऐच्छिक) --</option>
                    {MARATHA_SEVA_SANGH_34_CELLS.map((cell) => (
                      <option key={cell.num} value={cell.name}>
                        {String(cell.num).padStart(2, '0')}. {cell.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Membership Fee & Consolidated Official Support Notice */}
          <div className="mss-glossy-card rounded-2xl border border-[#E2E8F0] border-t-4 border-t-[#10945D] p-3 sm:p-6 space-y-3 sm:space-y-4">
            <h2 className="font-serifDevanagari text-lg sm:text-xl font-bold text-[#1E293B] pb-2 border-b border-[#E2E8F0]">
              3. सदस्यत्व शुल्क तपशील व पेमेंट सूचना
            </h2>

            {/* Official Fee Structure Table */}
            <div className="border border-[#E2E8F0] rounded-xl overflow-hidden">
              <table className="w-full text-sm text-left border-collapse">
                <thead className="bg-[#FFF7ED] text-[#1E293B] border-b border-[#E2E8F0]">
                  <tr>
                    <th className="py-2 px-3 sm:py-2.5 sm:px-4 font-bold">शुल्काचा तपशील</th>
                    <th className="py-2 px-3 sm:py-2.5 sm:px-4 font-bold text-right w-32 sm:w-36">रक्कम (INR)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] text-[#1E293B]">
                  <tr>
                    <td className="py-2 px-3 sm:py-2.5 sm:px-4">
                      सदस्यत्व शुल्क{' '}
                      <span className="text-xs text-[#64748B] block sm:inline">
                        (सविस्तर तपशील लवकरच अद्ययावत केला जाईल)
                      </span>
                    </td>
                    <td className="py-2 px-3 sm:py-2.5 sm:px-4 text-right font-mono tabular-nums font-semibold">₹ 5,000.00</td>
                  </tr>
                  <tr className="bg-[#F8FAFC] font-bold text-[#1E293B]">
                    <td className="py-2 px-3 sm:py-2.5 sm:px-4">एकूण देय रक्कम</td>
                    <td className="py-2 px-3 sm:py-2.5 sm:px-4 text-right font-mono tabular-nums text-base text-[#1E40AF]">₹ 5,000.00</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mss-glossy-blue border border-[#E2E8F0] rounded-xl px-3 py-2.5 sm:px-4 sm:py-3 text-sm sm:text-base text-[#334155] leading-relaxed flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-[#1E40AF] shrink-0 mt-1" />
              <span>
                अर्ज सबमिट केल्यानंतर सुरक्षित <strong>Razorpay Payment Window</strong> उघडेल. त्याद्वारे UPI (PhonePe / GPay / Paytm) किंवा डेबिट/क्रेडिट कार्डने ₹5,000 शुल्क भरता येईल.
              </span>
            </div>

            {/* Single Consolidated Support & Instruction Notice */}
            <div className="mss-glossy-amber border border-[#F4DFB4] rounded-xl p-3 sm:p-4 text-sm sm:text-base text-[#1E293B] space-y-1.5 leading-relaxed">
              <div className="font-bold text-base sm:text-lg text-[#1E293B] flex items-center gap-1.5">
                <Phone className="w-4 h-4 text-[#C2410C] shrink-0" />
                <span>महत्त्वाची सूचना व पेमेंट साहाय्य</span>
              </div>
              <ol className="list-decimal pl-5 space-y-1 text-[#334155]">
                <li>
                  पेमेंट पूर्ण झाल्यानंतर आपले अधिकृत PDF आय-कार्ड तयार होण्यास सुमारे <strong>5 मिनिटे</strong> लागू शकतात; त्यानंतर वरील <strong>"अर्जाची स्थिती तपासा"</strong> विभागातून आय-कार्ड डाऊनलोड करता येईल.
                </li>
                <li>
                  पेमेंट कट होऊनही 10 मिनिटांनंतर अर्ज मंजूर न झाल्यास अथवा पेमेंट पूर्ण करण्यासंदर्भात काही तांत्रिक अडचण असल्यास मराठा सेवा संघाच्या अधिकृत संपर्क क्रमांकावर किंवा <a href="mailto:contact@marathasewasangh.org" className="font-bold text-[#1E40AF] underline">contact@marathasewasangh.org</a> वर पेमेंटचा स्क्रीनशॉट शेअर करावा.
                </li>
              </ol>
            </div>
          </div>

          {/* Terms & Conditions (सदस्यत्वाचे नियम व अटी) */}
          <div className="mss-glossy-blue border border-[#E2E8F0] rounded-2xl p-3 sm:p-5 space-y-2 text-sm sm:text-base text-[#1E293B]">
            <h3 className="font-serifDevanagari text-base sm:text-lg font-bold text-[#1E293B] pb-2 border-b border-[#E2E8F0] flex items-center gap-2">
              <span>सदस्यत्वाचे नियम व अटी (Terms & Conditions)</span>
            </h3>
            <ol className="list-decimal pl-5 space-y-1.5 sm:space-y-2 text-[#334155] leading-relaxed">
              <li>
                <strong>पात्रता व माहितीची सत्यता:</strong> मराठा सेवा संघाची घटना, पंचसूत्री व शिव-फुले-शाहू-आंबेडकर विचारधारा मान्य असणाऱ्या कोणत्याही सुज्ञ नागरिकास सभासदत्वासाठी अर्ज करता येईल. अर्जात भरलेली सर्व वैयक्तिक माहिती अचूक आणि खरी असणे बंधनकारक आहे.
              </li>
              <li>
                <strong>मंजुरी व रद्द करण्याचे सर्वस्वी अधिकार:</strong> अर्जाची पडताळणी करून सदस्यत्व मंजूर करण्याचा किंवा नाकारण्याचा सर्वस्वी अधिकार मराठा सेवा संघ महाराष्ट्र राज्यकडे राखीव आहे. दिलेली माहिती किंवा कागदपत्रे चुकीची अथवा बनावट आढळल्यास कोणतीही पूर्वसूचना न देता सदस्यत्व व आय-कार्ड तात्काळ रद्द केले जाईल.
              </li>
              <li>
                <strong>शुल्क व परतावा धोरण:</strong> एकूण ₹5,000/- सदस्यत्व शुल्क भरणे आवश्यक आहे (शुल्काचा सविस्तर तपशील लवकरच अद्ययावत केला जाईल). एकदा भरलेले शुल्क कोणत्याही कारणास्तव परत (Non-Refundable) मिळणार नाही.
              </li>
              <li>
                <strong>शिस्त व नियमांतील बदल:</strong> प्रत्येक सदस्याने मराठा सेवा संघाची घटना व कार्यकारिणीचे निर्णय पाळणे बंधनकारक राहील. या नियम व अटींमध्ये बदल करण्याचा अंतिम अधिकार राज्य कार्यकारिणीकडे राखीव असेल.
              </li>
            </ol>
          </div>

          {/* Section 4: Mandatory Applicant Declaration */}
          <div className={`rounded-2xl border p-3 sm:p-5 transition-colors ${
            declarationAccepted
              ? 'mss-glossy-emerald border-[#10945D]'
              : 'mss-glossy-card border-[#E2E8F0]'
          }`}>
            <label className="flex items-start gap-2.5 sm:gap-3 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={declarationAccepted}
                onChange={(e) => {
                  setDeclarationAccepted(e.target.checked);
                  if (formAlert) setFormAlert('');
                }}
                className="w-4 h-4 mt-1 text-[#10945D] rounded border-[#E2E8F0] focus:ring-[#1E40AF] shrink-0 cursor-pointer"
              />
              <div className="text-sm sm:text-base text-[#1E293B] leading-relaxed">
                <strong className="block text-base sm:text-lg text-[#1E293B] font-serifDevanagari mb-1">
                  4. सदस्यत्व स्वयंघोषणापत्र <span className="text-[#C2410C]">*</span>
                </strong>
                "मी याद्वारे घोषित करतो/करते की, मला मराठा सेवा संघ महाराष्ट्र राज्यची घटना, पंचसूत्री व उद्दिष्टे पूर्णपणे मान्य आहेत. माझ्याद्वारे अर्जात भरलेली सर्व वैयक्तिक माहिती पूर्णपणे सत्य आणि अचूक आहे. अर्जातील कोणतीही माहिती चुकीची आढळल्यास माझे सदस्यत्व व आय-कार्ड तात्काळ रद्द करण्याचा आणि भरलेले शुल्क जप्त करण्याचा सर्वस्वी अधिकार मराठा सेवा संघाकडे राखीव राहील, याची मला पूर्ण जाणीव आहे."
              </div>
            </label>
          </div>

          {/* Existing Pending Form Recovery Banner */}
          {existingPendingMatch && (
            <div className="mss-glossy-amber border border-[#F4DFB4] rounded-2xl p-3.5 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 sm:gap-4">
              <div className="text-sm sm:text-base text-[#1E293B] space-y-1">
                <div className="font-bold text-base sm:text-lg text-[#1E293B] flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 text-[#C2410C] shrink-0" />
                  <span>आपला अर्ज यापूर्वीच जतन आहे (नवीन फॉर्म भरण्याची आवश्यकता नाही)</span>
                </div>
                <p className="leading-relaxed text-[#334155]">
                  अर्जदार: <strong className="text-[#1E293B]">{existingPendingMatch.app.salutation} {existingPendingMatch.app.fullName}</strong> · संदर्भ क्र.:{' '}
                  <strong className="font-mono text-[#1E40AF]">{existingPendingMatch.app.applicationNumber}</strong> · मोबाईल: <strong className="text-[#1E293B]">{existingPendingMatch.app.phone}</strong>. कृपया या अर्जाचे ₹5,000 पेमेंट पूर्ण करा.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setPendingApp(existingPendingMatch.app);
                  setShowPaymentModal(true);
                }}
                className="w-full sm:w-auto mss-btn-saffron font-bold px-5 py-2.5 rounded-xl text-sm sm:text-base flex items-center justify-center gap-2 shrink-0 cursor-pointer"
              >
                <CreditCard className="w-4 h-4" />
                <span>या अर्जाचे पेमेंट पूर्ण करा (₹5,000)</span>
              </button>
            </div>
          )}

          {/* Submit Button Section */}
          <div className="mss-glossy-card rounded-2xl border border-[#E2E8F0] p-3.5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
            <div className="text-sm sm:text-base text-[#334155] max-w-md space-y-1.5 leading-relaxed">
              {formAlert && (
                <div className="text-sm font-semibold text-[#C2410C] mss-glossy-amber p-2.5 rounded-xl border border-[#F4DFB4] flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 text-[#C2410C] shrink-0" />
                  <span>{formAlert}</span>
                </div>
              )}
              <p>
                सर्व माहिती तपासून वरील घोषणापत्रावर टिक करा. अर्ज जतन केल्यानंतर सुरक्षित पेमेंट खिडकी उघडेल.
              </p>
            </div>
            <button
              type="submit"
              disabled={isSubmittingForm}
              className="w-full sm:w-auto mss-btn-saffron disabled:opacity-65 font-bold px-6 py-2.5 sm:px-7 sm:py-3 rounded-xl text-base flex items-center justify-center gap-2 shrink-0 cursor-pointer"
            >
              <UserCheck className="w-4 h-4" />
              <span>{isSubmittingForm ? 'अर्ज जतन होत आहे...' : 'अर्ज जतन करा व ₹5,000 पेमेंट करा'}</span>
            </button>
          </div>
        </form>

        {/* Success Banner After Submission */}
        {submittedApp && (
          <div ref={submittedAppRef} className="mt-8 mss-glossy-emerald border border-[#A7F3D0] border-t-4 border-t-[#10945D] text-[#1E293B] rounded-2xl p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-7 h-7 text-[#10945D] shrink-0 mt-0.5" />
              <div className="space-y-3 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#A7F3D0] pb-2.5">
                  <h3 className="font-serifDevanagari text-xl sm:text-2xl font-bold text-[#1E293B]">
                    आपले आजीवन सदस्यत्व यशस्वीरित्या मंजूर झाले आहे
                  </h3>
                  <span className="px-2.5 py-1 rounded-lg bg-[#10945D] text-white font-semibold text-xs sm:text-sm">
                    मंजूर (Approved)
                  </span>
                </div>

                <div className="bg-white/95 p-4 rounded-xl border border-[#E2E8F0] space-y-2.5 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="text-[#64748B] block text-xs sm:text-sm">अधिकृत आजीवन सदस्य क्रमांक:</span>
                      <strong className="text-base sm:text-lg text-[#1E40AF] font-mono tabular-nums font-bold">
                        {submittedApp.memberNumber || 'MS/2026/MAHA/0001'}
                      </strong>
                    </div>
                    <div>
                      <span className="text-[#64748B] block text-xs sm:text-sm">अर्ज संदर्भ क्रमांक:</span>
                      <strong className="text-sm sm:text-base text-[#1E293B] font-mono">
                        {submittedApp.applicationNumber}
                      </strong>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                    {ORG_DETAILS.name} मध्ये आपले स्वागत आहे. आपले अधिकृत सदस्यत्व ओळखपत्र (ID Card) डाऊनलोडसाठी तयार आहे.
                  </p>

                  {emailDeliveryStatus === 'sending' && (
                    <div className="mss-glossy-blue border border-[#E2E8F0] text-[#1E293B] rounded-xl px-3 py-2 text-sm font-medium flex items-center gap-2">
                      <Mail className="w-4 h-4 text-[#1E40AF] shrink-0" />
                      <span>आपले अभिनंदन व सदस्य क्रमांक <strong>{emailDeliveryAddress}</strong> या ई-मेलवर पाठवले जात आहे...</span>
                    </div>
                  )}

                  {emailDeliveryStatus === 'sent' && (
                    <div className="mss-glossy-emerald border border-[#A7F3D0] text-[#065F46] rounded-xl px-3 py-2 text-sm font-medium flex items-center gap-2">
                      <Mail className="w-4 h-4 text-[#10945D] shrink-0" />
                      <span>आपले मनःपूर्वक अभिनंदन व अधिकृत सदस्य क्रमांक <strong>{emailDeliveryAddress}</strong> या ई-मेलवर पाठवले आहे (कृपया Inbox / Spam तपासा).</span>
                    </div>
                  )}

                  {emailDeliveryStatus === 'skipped' && (
                    <div className="mss-glossy-amber border border-[#F4DFB4] text-[#1E293B] rounded-xl px-3 py-2 text-sm font-medium flex items-center gap-2">
                      <Mail className="w-4 h-4 text-[#C2410C] shrink-0" />
                      <span>आपले सदस्यत्व मंजूर झाले असून खालील बटणावरून आपण आय-कार्ड डाऊनलोड करू शकता. (ई-मेल पाठवताना तात्पुरती तांत्रिक अडचण आली असल्यास कृपया <strong>{emailDeliveryAddress}</strong> नंतर तपासा.)</span>
                    </div>
                  )}

                  <div className="pt-1 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleDownloadApprovedCertificate(submittedApp)}
                      disabled={isDownloadingCert}
                      className="mss-btn-royal-blue font-semibold text-sm px-5 py-2.5 rounded-xl flex items-center gap-2 disabled:opacity-50 cursor-pointer"
                    >
                      <Download className={`w-4 h-4 text-[#FBBF24] ${isDownloadingCert ? 'animate-spin' : ''}`} />
                      {isDownloadingCert ? 'आय-कार्ड तयार होत आहे...' : 'अधिकृत आय-कार्ड डाऊनलोड (PDF)'}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedApp(null);
                        window.scrollTo({ top: 380, behavior: 'smooth' });
                      }}
                      className="bg-white hover:bg-[#FFF7ED] text-[#1E293B] border border-[#E2E8F0] text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
                    >
                      नवीन अर्ज भरा
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Razorpay Online Payment Modal Popup (Standard Institutional Checkout) */}
        {showPaymentModal && pendingApp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#1E293B]/55">
            <div className="mss-glossy-card rounded-2xl shadow-2xl border border-[#E2E8F0] w-full max-w-xl max-h-[95vh] flex flex-col overflow-y-auto relative">
              {/* Modal Header */}
              <div className="sticky top-0 z-30 mss-sapphire-showcase text-[#1E293B] px-5 py-4 flex items-center justify-between shrink-0 border-b-2 border-[#EA580C]">
                <div>
                  <h3 className="font-serifDevanagari font-bold text-lg sm:text-xl leading-tight text-[#1E293B]">
                    अधिकृत सदस्यत्व शुल्क पेमेंट — ₹5,000
                  </h3>
                  <p className="text-xs sm:text-sm text-[#C2410C] font-semibold mt-0.5">
                    {ORG_DETAILS.name}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowPaymentModal(false);
                    setPaymentStatusNotice('');
                  }}
                  className="px-2.5 py-1 rounded-lg bg-white/85 border border-[#E2E8F0] hover:bg-white text-[#1E293B] text-sm font-bold transition-colors shrink-0 cursor-pointer"
                  title="बंद करा"
                  aria-label="पेमेंट खिडकी बंद करा"
                >
                  ✕
                </button>
              </div>

              {/* Checkout Summary & Payment Action */}
              <div className="p-3.5 sm:p-6 space-y-4">
                {razorpayError && (
                  <div className="p-3 mss-glossy-amber border border-[#F4DFB4] text-[#C2410C] text-sm rounded-xl flex items-center justify-between gap-2 font-medium">
                    <span>{razorpayError}</span>
                    <button
                      type="button"
                      onClick={() => setRazorpayError('')}
                      className="text-[#1E293B] hover:text-[#C2410C] font-bold"
                    >
                      ✕
                    </button>
                  </div>
                )}

                {paymentStatusNotice && (
                  <div className="p-3 mss-glossy-blue border border-[#E2E8F0] text-[#1E293B] text-sm rounded-xl font-medium leading-relaxed">
                    {paymentStatusNotice}
                  </div>
                )}

                {existingPendingMatch && existingPendingMatch.app.id === pendingApp.id && (
                  <div className="p-3 mss-glossy-amber border border-[#F4DFB4] text-[#1E293B] text-sm rounded-xl font-medium leading-relaxed">
                    <strong>टीप:</strong> आपला अर्ज यापूर्वीच जतन केलेला आहे (संदर्भ क्र.: <span className="font-mono font-bold text-[#1E40AF]">{pendingApp.applicationNumber}</span>). नवीन फॉर्म न भरता या अर्जाचे ₹5,000 शुल्क पूर्ण करा.
                  </div>
                )}

                {/* Order Summary Table */}
                <div className="border border-[#E2E8F0] rounded-xl overflow-hidden text-sm">
                  <div className="bg-[#FFF7ED] px-4 py-2 border-b border-[#E2E8F0] font-bold text-[#1E293B]">
                    अर्ज व देय रकमेचा तपशील
                  </div>
                  <div className="divide-y divide-[#E2E8F0] bg-white">
                    <div className="px-4 py-2 flex justify-between gap-2">
                      <span className="text-[#64748B]">अर्जदाराचे नाव</span>
                      <span className="font-bold text-[#1E293B] text-right">{pendingApp.salutation} {pendingApp.fullName}</span>
                    </div>
                    <div className="px-4 py-2 flex justify-between gap-2">
                      <span className="text-[#64748B]">अर्ज संदर्भ क्रमांक</span>
                      <span className="font-mono font-semibold text-[#1E293B]">{pendingApp.applicationNumber}</span>
                    </div>
                    <div className="px-4 py-2 flex justify-between gap-2">
                      <span className="text-[#64748B]">सदस्यत्व शुल्क (सविस्तर तपशील लवकरच अद्ययावत)</span>
                      <span className="font-mono tabular-nums font-bold text-[#1E40AF] text-base shrink-0">₹ 5,000.00</span>
                    </div>
                  </div>
                </div>

                {/* Primary Verified Payment Button */}
                <div className="mss-glossy-blue border border-[#E2E8F0] rounded-xl p-4 text-center space-y-3">
                  <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                    UPI (PhonePe / GPay / Paytm) किंवा कार्डद्वारे पेमेंट पूर्ण करा. पेमेंट पडताळणी होताच आपले अधिकृत आय-कार्ड तात्काळ तयार होईल.
                  </p>

                  <button
                    type="button"
                    onClick={() => handleStartRazorpayCheckout(pendingApp)}
                    disabled={isRazorpayLoading}
                    className="w-full px-6 py-3 mss-btn-saffron font-bold text-base rounded-xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>{isRazorpayLoading ? 'Razorpay पेमेंट खिडकी उघडत आहे...' : 'Razorpay द्वारे सुरक्षित ₹5,000 भरा'}</span>
                  </button>

                  <p className="text-xs sm:text-sm text-[#64748B]">
                    अधिकृत पेमेंट पडताळणीनंतरच सदस्यत्व क्रमांक व आय-कार्ड जारी केले जाते.
                  </p>
                </div>

                {/* Secondary Direct Payment Page + Live Webhook Status Checker */}
                <div className="bg-white border border-[#E2E8F0] rounded-xl p-3.5 space-y-2.5">
                  <div className="text-sm text-[#334155] leading-relaxed">
                    <strong className="text-[#1E293B] block mb-0.5">पॉपअप खिडकी न उघडल्यास पर्यायी सुविधा:</strong>
                    पर्यायी लिंकवरून पेमेंट केल्यास 2–5 मिनिटांत अर्ज आपोआप मंजूर होतो. त्यानंतर खालील <em>"पेमेंट स्थिती तपासा"</em> बटनावर क्लिक करा.
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={`https://pages.razorpay.com/pl_TyW790BRUB7ZLD/view?full_name=${encodeURIComponent(pendingApp.fullName)}&name=${encodeURIComponent(pendingApp.fullName)}&email=${encodeURIComponent(pendingApp.email)}&phone=${encodeURIComponent(pendingApp.phone)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 bg-white hover:bg-[#FFF7ED] text-[#1E293B] border border-[#E2E8F0] font-semibold text-sm rounded-xl flex items-center gap-1.5 transition-colors"
                    >
                      <span>पर्यायी Razorpay लिंक</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#1E40AF]" />
                    </a>
                    <button
                      type="button"
                      disabled={isCheckingPaymentStatus}
                      onClick={async () => {
                        if (!pendingApp) return;
                        setIsCheckingPaymentStatus(true);
                        setPaymentStatusNotice('');
                        try {
                          const remoteApp = onTrackRemote
                            ? await onTrackRemote(pendingApp.id) || await onTrackRemote(pendingApp.phone)
                            : null;
                          if (remoteApp && remoteApp.status === 'approved' && remoteApp.paymentConfirmed) {
                            await handleConfirmPaymentCompleted(pendingApp, {
                              paymentId: remoteApp.paymentRef || remoteApp.razorpayPaymentId || 'webhook_verified',
                              orderId: remoteApp.razorpayOrderId || '',
                              approvedFromServer: remoteApp,
                            });
                          } else {
                            setPaymentStatusNotice(
                              'Razorpay कडून अद्याप पेमेंट कन्फर्मेशन प्राप्त झालेले नाही (स्थिती: Pending). कृपया वरील बटनावरून पेमेंट पूर्ण करा; किंवा रक्कम कट झाली असल्यास 2–5 मिनिटांनंतर पुन्हा तपासा.'
                            );
                          }
                        } finally {
                          setIsCheckingPaymentStatus(false);
                        }
                      }}
                      className="px-3.5 py-2 mss-btn-royal-blue disabled:opacity-60 font-semibold text-sm rounded-xl flex items-center gap-1.5 cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#FBBF24]" />
                      <span>{isCheckingPaymentStatus ? 'तपासत आहे...' : 'पेमेंट स्थिती तपासा'}</span>
                    </button>
                  </div>
                </div>

                {/* Clean Modal Footer */}
                <div className="flex items-center justify-between flex-wrap gap-2 text-xs sm:text-sm text-[#64748B] pt-2 border-t border-[#E2E8F0]">
                  <span>तांत्रिक मदतीसाठी मुख्य पानावरील पेमेंट साहाय्य कक्षाशी संपर्क साधावा.</span>
                  <button
                    type="button"
                    onClick={() => {
                      setShowPaymentModal(false);
                      setPaymentStatusNotice('');
                    }}
                    className="px-3.5 py-1.5 bg-[#F8FAFC] border border-[#E2E8F0] hover:bg-[#FFF7ED] text-[#1E293B] text-sm font-semibold rounded-xl transition-colors cursor-pointer"
                  >
                    बंद करा
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {verifiedCorrectionSession && (
          <MemberChangeRequestModal
            member={verifiedCorrectionSession.member}
            eligibility={verifiedCorrectionSession.eligibility}
            verifyToken={verifiedCorrectionSession.verifyToken}
            verifiedPhone={verifiedCorrectionSession.verifiedPhone}
            verifiedEmail={verifiedCorrectionSession.verifiedEmail}
            onClose={() => setVerifiedCorrectionSession(null)}
            onMemberUpdated={async (updatedMember) => {
              addApprovedMemberToCache(updatedMember);
              if (searchResult && searchResult !== 'not_found' && searchResult.id === updatedMember.id) {
                setSearchResult(updatedMember);
              }
              await onMemberUpdated?.(updatedMember);
            }}
          />
        )}
      </div>
    </div>
  );
};
