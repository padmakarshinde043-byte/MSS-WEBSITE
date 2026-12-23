import React, { useState, useEffect, useCallback, useRef, Suspense, lazy } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { PageNavigationBar } from './components/PageNavigationBar';
import { HomeTab } from './components/HomeTab';
import { OfflineIndicator } from './components/PWAInstallButton';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useBookPageSwipe } from './hooks/useBookPageSwipe';

const CHUNK_RELOAD_GUARD_KEY = 'mss_chunk_reload_at_v1';

function isChunkLoadError(err: unknown): boolean {
  const msg = String((err as Error)?.message || err || '').toLowerCase();
  return (
    msg.includes('failed to fetch dynamically imported module') ||
    msg.includes('error loading dynamically imported module') ||
    msg.includes('importing a module script failed') ||
    msg.includes('chunkloaderror') ||
    msg.includes('loading chunk')
  );
}

async function recoverFromStaleChunk(): Promise<void> {
  if (typeof window === 'undefined') return;
  try {
    const lastReloadRaw = sessionStorage.getItem(CHUNK_RELOAD_GUARD_KEY);
    const lastReloadAt = lastReloadRaw ? Number(lastReloadRaw) : 0;
    if (Number.isFinite(lastReloadAt) && Date.now() - lastReloadAt < 15000) {
      return;
    }
    sessionStorage.setItem(CHUNK_RELOAD_GUARD_KEY, String(Date.now()));
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.allSettled(keys.map((k) => caches.delete(k)));
    }
  } catch {
    // ignore storage/cache errors
  }
  window.location.reload();
}

function lazyWithRetry<T extends React.ComponentType<any>>(
  importer: () => Promise<{ default: T }>
): React.LazyExoticComponent<T> {
  return lazy(async () => {
    try {
      return await importer();
    } catch (firstErr) {
      if (isChunkLoadError(firstErr)) {
        try {
          await new Promise((r) => setTimeout(r, 250));
          return await importer();
        } catch (secondErr) {
          await recoverFromStaleChunk();
          throw secondErr;
        }
      }
      throw firstErr;
    }
  });
}

const loadAboutTab = () => import('./components/AboutTab');
const loadAllOfficeBearersTab = () => import('./components/AllOfficeBearersTab');
const loadAdvisoryBoardTab = () => import('./components/AdvisoryBoardTab');
const loadNewsTab = () => import('./components/NewsTab');
const loadMembershipTab = () => import('./components/MembershipTab');
const loadContactTab = () => import('./components/ContactTab');
const loadAdminTab = () => import('./components/AdminTab');
const loadPrivacyPolicyTab = () => import('./components/PrivacyPolicyTab');
const loadCenterUpdatePage = () => import('./components/CenterUpdatePage');
const loadFounderProfileTab = () => import('./components/FounderProfileTab');
const loadPublicAppointmentLetterPage = () => import('./components/PublicAppointmentLetterPage');
const loadIdeologyShivdharmaTab = () => import('./components/IdeologyShivdharmaTab');
const loadWings33Tab = () => import('./components/Wings33Tab');
const loadInitiativesTab = () => import('./components/InitiativesTab');
const loadPublicationsTab = () => import('./components/PublicationsTab');
const loadGalleryTab = () => import('./components/GalleryTab');
const loadBlogTab = () => import('./components/BlogTab');

const AboutTab = lazyWithRetry(() => loadAboutTab().then((m) => ({ default: m.AboutTab })));
const AllOfficeBearersTab = lazyWithRetry(() =>
  loadAllOfficeBearersTab().then((m) => ({ default: m.AllOfficeBearersTab }))
);
const AdvisoryBoardTab = lazyWithRetry(() =>
  loadAdvisoryBoardTab().then((m) => ({ default: m.AdvisoryBoardTab }))
);
const MembershipTab = lazyWithRetry(() =>
  loadMembershipTab().then((m) => ({ default: m.MembershipTab }))
);
const ContactTab = lazyWithRetry(() => loadContactTab().then((m) => ({ default: m.ContactTab })));
const AdminTab = lazyWithRetry(() => loadAdminTab().then((m) => ({ default: m.AdminTab })));
const PrivacyPolicyTab = lazyWithRetry(() =>
  loadPrivacyPolicyTab().then((m) => ({ default: m.PrivacyPolicyTab }))
);
const CenterUpdatePage = lazyWithRetry(() =>
  loadCenterUpdatePage().then((m) => ({ default: m.CenterUpdatePage }))
);
const FounderProfileTab = lazyWithRetry(() =>
  loadFounderProfileTab().then((m) => ({ default: m.FounderProfileTab }))
);
const PublicAppointmentLetterPage = lazyWithRetry(() =>
  loadPublicAppointmentLetterPage().then((m) => ({ default: m.PublicAppointmentLetterPage }))
);
const IdeologyShivdharmaTab = lazyWithRetry(() =>
  loadIdeologyShivdharmaTab().then((m) => ({ default: m.IdeologyShivdharmaTab }))
);
const Wings33Tab = lazyWithRetry(() => loadWings33Tab().then((m) => ({ default: m.Wings33Tab })));
const InitiativesTab = lazyWithRetry(() =>
  loadInitiativesTab().then((m) => ({ default: m.InitiativesTab }))
);
const PublicationsTab = lazyWithRetry(() =>
  loadPublicationsTab().then((m) => ({ default: m.PublicationsTab }))
);
const GalleryTab = lazyWithRetry(() => loadGalleryTab().then((m) => ({ default: m.GalleryTab })));
const BlogTab = lazyWithRetry(() => loadBlogTab().then((m) => ({ default: m.BlogTab })));

const safePrefetch = (loader: () => Promise<unknown>) => {
  loader().catch(() => {});
};

const prefetchTabChunk = (tabId: string) => {
  switch (tabId) {
    case 'about':
    case 'objectives':
      safePrefetch(loadAboutTab);
      break;
    case 'office_bearers':
    case 'leadership':
    case 'division_leadership':
    case 'district_leadership':
    case 'appointments':
      safePrefetch(loadAllOfficeBearersTab);
      break;
    case 'ideology_shivdharma':
      safePrefetch(loadIdeologyShivdharmaTab);
      break;
    case 'wings_33':
    case 'sambhaji_brigade':
    case 'women_leadership':
      safePrefetch(loadWings33Tab);
      break;
    case 'initiatives':
      safePrefetch(loadInitiativesTab);
      break;
    case 'publications':
      safePrefetch(loadPublicationsTab);
      break;
    case 'gallery':
    case 'news':
      safePrefetch(loadGalleryTab);
      safePrefetch(loadNewsTab);
      break;
    case 'blog':
      safePrefetch(loadBlogTab);
      break;
    case 'advisory':
      safePrefetch(loadAdvisoryBoardTab);
      break;
    case 'membership':
      safePrefetch(loadMembershipTab);
      fetchApprovedMembersCached(false).catch(() => {});
      break;
    case 'contact':
      safePrefetch(loadContactTab);
      break;
    case 'privacy':
      safePrefetch(loadPrivacyPolicyTab);
      break;
    case 'founder_profile':
      safePrefetch(loadFounderProfileTab);
      break;
    case 'admin':
      safePrefetch(loadAdminTab);
      break;
    default:
      break;
  }
};

const TabLoadingFallback: React.FC = () => (
  <div className="min-h-[52vh] flex flex-col items-center justify-center py-16 px-4 mss-theme-canvas text-[#1E293B]">
    <div className="w-9 h-9 rounded-full border-[3px] border-[#CBD5E1] border-t-[#EA580C] animate-spin mb-3" />
    <p className="text-[15px] font-bold text-[#475569]">विभाग उघडत आहे...</p>
  </div>
);
import {
  INITIAL_NEWS,
  INITIAL_APPLICATIONS,
  INITIAL_GOV_ORDERS,
  INITIAL_LATEST_BANNERS,
  NewsItem,
  MembershipApplication,
  GovOrder,
  LatestBannerItem,
} from './data/mahasanghData';
import {
  testConnectionOncePerSession,
  fetchNewsCached,
  fetchGovOrders,
  saveNewsToFirestore,
  saveApplicationToFirestore,
  trackSingleApplicationDetailed,
  purgeStaleApplicationFromCachesByContact,
  fetchApplicationsForAdmin,
  fetchApprovedMembersCached,
  getRegisteredMembersCountOncePerSession,
  getCachedRegisteredMembersCountSync,
  safeCacheApplications,
  safeStorageGet,
  approveApplicationInFirestore,
  rejectApplicationInFirestore,
  deleteApplicationFromFirestore,
  updateMemberInFirestore,
  saveContactToFirestore,
  deleteNewsFromFirestore,
  sortNewsDescending,
  fetchLatestBannersCached,
  saveLatestBannerToFirestore,
  deleteLatestBannerFromFirestore,
  sortLatestBannersDescending,
  updateLatestBannersCache,
} from './firebase';
import {
  shouldRemoveFromCacheOnDelete,
  normalizePhone10,
} from './utils/applicationCleanup';
import {
  resolveTabFromLocation,
  resolveInitialTabOnLoad,
  normalizeTabId,
  syncBrowserUrlForTab,
  syncDocumentMetaForTab,
} from './utils/routes';

export function App() {
  const [currentTab, setCurrentTabState] = useState<string>(() => resolveInitialTabOnLoad());
  const [visitedTabs, setVisitedTabs] = useState<Record<string, boolean>>(() => ({
    [currentTab]: true,
  }));
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [isRefreshingNews, setIsRefreshingNews] = useState(false);
  const [isLoadingAdminApps, setIsLoadingAdminApps] = useState(false);
  const [registeredMembersCount, setRegisteredMembersCount] = useState<number | null>(() =>
    getCachedRegisteredMembersCountSync()
  );

  // Unified tab navigation: updates React state AND pushes clean page URL to browser address bar
  const navigateToTab = useCallback((nextTab: string) => {
    const normalized = normalizeTabId(nextTab);
    setCurrentTabState(normalized);
    syncBrowserUrlForTab(normalized, 'push');
  }, []);

  const mainSwipeRef = useRef<HTMLElement | null>(null);
  const isPublicPage =
    currentTab !== 'admin' &&
    currentTab !== 'center_update' &&
    currentTab !== 'appointment_letter';
  const bookSwipe = useBookPageSwipe(mainSwipeRef, {
    currentTab,
    onNavigate: navigateToTab,
    onPrefetchTab: prefetchTabChunk,
    enabled: isPublicPage,
  });

  // Track visited tabs, keep document <title> + canonical link synced, and normalize legacy hash routes
  useEffect(() => {
    const normalized = normalizeTabId(currentTab);
    setVisitedTabs((prev) => (prev[normalized] ? prev : { ...prev, [normalized]: true }));
    syncDocumentMetaForTab(normalized);
  }, [currentTab]);

  // On initial mount, sync the address bar to the resolved initial tab (resets to '/' on public page reload, or normalizes legacy hash/alias paths)
  useEffect(() => {
    syncBrowserUrlForTab(currentTab, 'replace');
  }, []);

  // Applications state (Starts from local storage, defaults to empty array)
  const [applications, setApplications] = useState<MembershipApplication[]>(() => {
    try {
      const saved = safeStorageGet('mahasangh_applications');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return [];
  });

  const [govOrders, setGovOrders] = useState<GovOrder[]>(() => {
    try {
      const saved = localStorage.getItem('mss_gov_orders_cache_v2');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    return INITIAL_GOV_ORDERS;
  });

  // News state (Starts from local storage or cached data, always newest first)
  const [newsList, setNewsList] = useState<NewsItem[]>(() => {
    try {
      localStorage.removeItem('mss_news_cache_v3');
      const saved = localStorage.getItem('mss_news_cache_v4');
      if (saved) return sortNewsDescending(JSON.parse(saved));
    } catch (e) {
      console.error(e);
    }
    return sortNewsDescending(INITIAL_NEWS);
  });

  const [latestBanners, setLatestBanners] = useState<LatestBannerItem[]>(() => {
    try {
      localStorage.removeItem('mahasangh_latest_banners_cache_v1');
      localStorage.removeItem('mahasangh_latest_banners_cache_time_v1');
      localStorage.removeItem('mss_latest_banners_cache_v1');
      const saved = localStorage.getItem('mss_latest_banners_cache_v2');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return sortLatestBannersDescending(
            parsed.filter((b: LatestBannerItem) => b?.id !== 'banner-1' && b?.id !== 'banner-2')
          );
        }
      }
    } catch {}
    return INITIAL_LATEST_BANNERS;
  });

  const handleRefreshLatestBanners = async () => {
    const fresh = await fetchLatestBannersCached(true);
    setLatestBanners(fresh);
  };

  const handleAddLatestBanner = async (banner: LatestBannerItem) => {
    await saveLatestBannerToFirestore(banner);
    setLatestBanners((prev) => {
      const next = sortLatestBannersDescending([banner, ...prev.filter((b) => b.id !== banner.id)]);
      updateLatestBannersCache(next);
      return next;
    });
  };

  const handleDeleteLatestBanner = async (bannerId: string) => {
    await deleteLatestBannerFromFirestore(bannerId);
    setLatestBanners((prev) => {
      const next = prev.filter((b) => b.id !== bannerId);
      updateLatestBannersCache(next);
      return next;
    });
  };

  // Listen to browser Back/Forward (popstate) and hashchange events across all pages
  useEffect(() => {
    const handleLocationChange = () => {
      const resolved = resolveTabFromLocation();
      setCurrentTabState(resolved);
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  // Global Right Click & Copy (Ctrl+C / Selection) Protection across website
  useEffect(() => {
    const isEditableElement = (target: EventTarget | null): boolean => {
      if (!(target instanceof HTMLElement)) return false;
      const tag = target.tagName.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return true;
      if (target.isContentEditable) return true;
      return Boolean(target.closest('input, textarea, select, [contenteditable="true"], .allow-copy, .admin-panel'));
    };

    const handleContextMenu = (e: MouseEvent) => {
      if (isEditableElement(e.target)) return;
      e.preventDefault();
      return false;
    };

    const handleCopyOrCutOrSelect = (e: Event) => {
      if (isEditableElement(e.target)) return;
      e.preventDefault();
      return false;
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isEditableElement(e.target)) return;
      const key = (e.key || '').toLowerCase();
      if ((e.ctrlKey || e.metaKey) && ['c', 'x', 'a', 'u', 's', 'p'].includes(key)) {
        e.preventDefault();
        return false;
      }
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && ['i', 'j', 'c'].includes(key)) {
        e.preventDefault();
        return false;
      }
    };

    document.addEventListener('contextmenu', handleContextMenu, { capture: true });
    document.addEventListener('copy', handleCopyOrCutOrSelect, { capture: true });
    document.addEventListener('cut', handleCopyOrCutOrSelect, { capture: true });
    document.addEventListener('selectstart', handleCopyOrCutOrSelect, { capture: true });
    document.addEventListener('dragstart', handleCopyOrCutOrSelect, { capture: true });
    document.addEventListener('keydown', handleKeyDown, { capture: true });

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu, { capture: true } as any);
      document.removeEventListener('copy', handleCopyOrCutOrSelect, { capture: true } as any);
      document.removeEventListener('cut', handleCopyOrCutOrSelect, { capture: true } as any);
      document.removeEventListener('selectstart', handleCopyOrCutOrSelect, { capture: true } as any);
      document.removeEventListener('dragstart', handleCopyOrCutOrSelect, { capture: true } as any);
      document.removeEventListener('keydown', handleKeyDown, { capture: true } as any);
    };
  }, []);

  // On initial mount (and when switching from /admin or /center-update to public site):
  // Immediately load only Home-critical data (banners + member count) and defer secondary tab prefetches
  // to browser idle time so FCP/LCP/TBT stay fast with zero network waterfall congestion.
  const hasLoadedPublicStartupRef = useRef(false);
  const hasLoadedNewsAndOrdersRef = useRef(false);

  const loadSecondaryPublicData = useCallback(() => {
    if (hasLoadedNewsAndOrdersRef.current) return;
    hasLoadedNewsAndOrdersRef.current = true;
    Promise.allSettled([fetchNewsCached(false), fetchGovOrders(false)])
      .then(([newsRes, govRes]) => {
        if (newsRes.status === 'fulfilled') setNewsList(newsRes.value);
        if (govRes.status === 'fulfilled') setGovOrders(govRes.value);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (currentTab === 'news' || currentTab === 'gallery') {
      loadSecondaryPublicData();
    }
  }, [currentTab, loadSecondaryPublicData]);

  useEffect(() => {
    if (currentTab === 'admin' || currentTab === 'center_update' || hasLoadedPublicStartupRef.current) return;
    hasLoadedPublicStartupRef.current = true;

    // 1. Critical Home data only (above-the-fold count + latest banners)
    Promise.allSettled([
      fetchLatestBannersCached(false),
      getRegisteredMembersCountOncePerSession(),
    ])
      .then(([bannerRes, countRes]) => {
        if (bannerRes.status === 'fulfilled' && Array.isArray(bannerRes.value)) setLatestBanners(bannerRes.value);
        if (countRes.status === 'fulfilled' && typeof countRes.value === 'number') {
          setRegisteredMembersCount(countRes.value);
        }
      })
      .catch((err) => {
        console.warn('Data init error:', err);
      });

    // 2. Defer non-critical background prefetches until browser is idle
    const runDeferredPrefetches = () => {
      testConnectionOncePerSession().catch(() => {});
      loadSecondaryPublicData();
      import('./services/rkFirebaseService')
        .then(({ fetchDynamicLeaders, fetchOfficials, fetchAppointedPosts }) => {
          fetchDynamicLeaders(false).catch(() => {});
          fetchOfficials(false).catch(() => {});
          fetchAppointedPosts(false).catch(() => {});
        })
        .catch(() => {});
    };

    const w = window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout?: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === 'function') {
      const idleId = w.requestIdleCallback(runDeferredPrefetches, { timeout: 2400 });
      return () => w.cancelIdleCallback?.(idleId);
    }
    const timerId = window.setTimeout(runDeferredPrefetches, 2000);
    return () => window.clearTimeout(timerId);
  }, [currentTab, loadSecondaryPublicData]);

  useEffect(() => {
    // Listen to photo hydration across components
    const handlePhotosHydrated = (e: Event) => {
      const customEvent = e as CustomEvent;
      const photosMap = customEvent.detail as Record<string, string>;
      if (photosMap && typeof photosMap === 'object') {
        setApplications((prev) =>
          prev.map((app) => (photosMap[app.id] && !app.photo ? { ...app, photo: photosMap[app.id], hasPhoto: true } : app))
        );
      }
    };
    window.addEventListener('mahasangh_app_photos_hydrated', handlePhotosHydrated);

    // Instant local synchronization when admin publishes news or circulars
    const handleNewsSync = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail && Array.isArray(customEvent.detail)) {
        setNewsList(customEvent.detail);
      }
    };
    window.addEventListener('mahasangh_news_updated', handleNewsSync);
    const handleBannersSync = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail && Array.isArray(customEvent.detail)) {
        setLatestBanners(customEvent.detail);
      }
    };
    window.addEventListener('mahasangh_banners_updated', handleBannersSync);
    const handleApprovedSync = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (Array.isArray(customEvent.detail)) {
        setApplications((prev) => {
          const pendingOrLocal = prev.filter((p) => p.status !== 'approved');
          if (pendingOrLocal.length === 0) return customEvent.detail;
          const approvedIds = new Set(customEvent.detail.map((a: MembershipApplication) => a.id));
          return [...customEvent.detail, ...pendingOrLocal.filter((p) => !approvedIds.has(p.id))];
        });
      }
    };
    window.addEventListener('mahasangh_approved_updated', handleApprovedSync);
    return () => {
      window.removeEventListener('mahasangh_app_photos_hydrated', handlePhotosHydrated);
      window.removeEventListener('mahasangh_news_updated', handleNewsSync);
      window.removeEventListener('mahasangh_banners_updated', handleBannersSync);
      window.removeEventListener('mahasangh_approved_updated', handleApprovedSync);
    };
  }, []);

  // Applications loading:
  // - Admin Panel fetches once right after successful login (inside AdminTab) + via manual Refresh button (zero background polling/reads).
  // - Public Membership tab shares deduplicated approved-directory fetch with RegisteredMembersDirectory.
  useEffect(() => {
    if (currentTab === 'membership') {
      fetchApprovedMembersCached(false)
        .then((approved) => {
          if (Array.isArray(approved)) {
            setApplications(approved);
            setRegisteredMembersCount(approved.length);
          }
        })
        .catch((err) => console.warn('Public approved members cache load notice:', err));
    }
  }, [currentTab]);

  // Exit Admin or standalone Center Update page to Main Public Website
  const handleExitAdmin = () => {
    navigateToTab('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Manual News Refresh (Only reads Firestore when explicitly requested)
  const handleRefreshNews = async () => {
    setIsRefreshingNews(true);
    try {
      const freshNews = await fetchNewsCached(true);
      setNewsList(freshNews);
    } catch (err) {
      console.warn('Failed to refresh news:', err);
    } finally {
      setIsRefreshingNews(false);
    }
  };

  // Add application (optionally skip Firestore write if already written atomically)
  const handleAddApplication = async (
    newApp: MembershipApplication,
    options?: { skipFirestore?: boolean }
  ) => {
    setApplications((prev) => {
      const updated = [newApp, ...prev.filter((a) => a.id !== newApp.id)];
      safeCacheApplications(updated);
      return updated;
    });

    if (options?.skipFirestore) return;

    try {
      await saveApplicationToFirestore(newApp);
    } catch (err) {
      console.warn('Saved application locally, Firestore sync error:', err);
    }
  };

  // Self-heal stale local caches & React state when Firestore confirms a record was deleted
  const handlePurgeLocalContact = (params: { phone?: string; email?: string; queryTerm?: string }) => {
    purgeStaleApplicationFromCachesByContact({ phone: params.phone, email: params.email });
    setApplications((prev) => {
      const q = (params.queryTerm || '').trim().toLowerCase();
      const qDigits = q.replace(/\D/g, '');
      const filtered = prev.filter((a) => {
        if (params.phone || params.email) {
          if (
            shouldRemoveFromCacheOnDelete(
              a,
              { id: '', phone: params.phone, email: params.email },
              { removeAllMatchingPhone: true }
            )
          ) {
            return false;
          }
        }
        if (q) {
          const sameAppNo = a.applicationNumber && a.applicationNumber.toLowerCase() === q;
          const sameMemberNo = a.memberNumber && a.memberNumber.toLowerCase() === q;
          const samePhone = qDigits.length >= 10 && normalizePhone10(a.phone) === qDigits.slice(-10);
          if (sameAppNo || sameMemberNo || samePhone) {
            return false;
          }
        }
        return true;
      });
      safeCacheApplications(filtered);
      return filtered;
    });
  };

  // Single-document tracking (At most a few targeted reads)
  const handleTrackRemote = async (queryTerm: string): Promise<MembershipApplication | null> => {
    try {
      const { app: found, verifiedFromServer } = await trackSingleApplicationDetailed(queryTerm);
      if (found) {
        // Update or insert found app locally so edited details / photos reflect immediately
        setApplications((prev) => {
          const exists = prev.some((a) => a.id === found.id);
          const updated = exists
            ? prev.map((a) => (a.id === found.id ? found : a))
            : [found, ...prev];
          safeCacheApplications(updated);
          return updated;
        });
      } else if (verifiedFromServer) {
        // Firestore confirmed this exact identifier does not exist (deleted) -> clean stale local copies
        const digits = queryTerm.replace(/\D/g, '');
        handlePurgeLocalContact({
          phone: digits.length >= 10 ? digits.slice(-10) : undefined,
          queryTerm,
        });
      }
      return found;
    } catch (err) {
      console.warn('Remote tracking error:', err);
      return null;
    }
  };

  // Admin: Fetch applications on demand (pass forceRefresh=true for manual Refresh / after cleanup)
  const handleFetchAdminApplications = async (forceRefresh = false) => {
    setIsLoadingAdminApps(true);
    try {
      const promises: Promise<any>[] = [fetchApplicationsForAdmin(forceRefresh)];
      if (!hasLoadedPublicStartupRef.current) {
        hasLoadedPublicStartupRef.current = true;
        promises.push(
          fetchLatestBannersCached(false).then((b) => Array.isArray(b) && setLatestBanners(b)).catch(() => {}),
          fetchNewsCached(false).then((n) => Array.isArray(n) && setNewsList(n)).catch(() => {}),
          fetchGovOrders(false).then((g) => Array.isArray(g) && setGovOrders(g)).catch(() => {})
        );
      }
      const [list] = await Promise.all(promises);
      if (Array.isArray(list)) {
        setApplications(list);
        safeCacheApplications(list);
      }
    } catch (err) {
      console.warn('Fetch admin applications error:', err);
    } finally {
      setIsLoadingAdminApps(false);
    }
  };

  // Admin: Approve application (syncs state & localStorage; skips Firestore write if already committed atomically)
  const handleApproveApplication = async (
    id: string,
    memberNumber: string,
    options?: { skipFirestore?: boolean }
  ) => {
    setApplications((prev) => {
      const updated = prev.map((app) =>
        app.id === id
          ? {
              ...app,
              status: 'approved' as const,
              memberNumber,
              paymentConfirmed: true,
              approvedAt: app.approvedAt || new Date().toISOString(),
            }
          : app
      );
      safeCacheApplications(updated);
      return updated;
    });

    if (options?.skipFirestore) return;

    try {
      await approveApplicationInFirestore(id, memberNumber);
    } catch (err) {
      console.warn('Approved locally, Firestore sync error:', err);
    }
  };

  // Admin: Reject application (Single write, syncs state & localStorage & Firestore)
  const handleRejectApplication = async (id: string, reason: string) => {
    setApplications((prev) => {
      const updated = prev.map((app) =>
        app.id === id
          ? {
              ...app,
              status: 'rejected' as const,
              rejectReason: reason,
              rejectedAt: new Date().toISOString(),
            }
          : app
      );
      safeCacheApplications(updated);
      return updated;
    });

    try {
      await rejectApplicationInFirestore(id, reason);
    } catch (err) {
      console.warn('Rejected locally, Firestore sync error:', err);
    }
  };

  // Admin: Delete application permanently (deletes Firestore doc + duplicates/ghosts, then purges state & all caches)
  const handleDeleteApplication = async (id: string) => {
    const targetApp = applications.find((app) => app.id === id);
    const res = await deleteApplicationFromFirestore(id, targetApp);

    setApplications((prev) => {
      const targetMeta = {
        id,
        applicationNumber: targetApp?.applicationNumber,
        phone: targetApp?.phone,
        email: targetApp?.email,
        status: targetApp?.status,
      };
      const updated = prev.filter(
        (app) =>
          !res.deletedDocIds.includes(app.id) &&
          !shouldRemoveFromCacheOnDelete(app, targetMeta, {
            removeAllMatchingPhone: res.removedAllForPhone,
          })
      );
      safeCacheApplications(updated);
      return updated;
    });
  };

  // Admin: Full Member Edit / Update (memberNumber & all fields, syncs state, cache & MySQL backend)
  const handleUpdateMember = async (updatedMember: MembershipApplication) => {
    await updateMemberInFirestore(updatedMember);

    setApplications((prev) => {
      const exists = prev.some((app) => app.id === updatedMember.id);
      const updated = exists
        ? prev.map((app) => (app.id === updatedMember.id ? updatedMember : app))
        : [updatedMember, ...prev];
      safeCacheApplications(updated);
      return updated;
    });
  };

  // Admin: Add news (Single write, sorted newest first)
  const handleAddNews = async (newNews: NewsItem) => {
    const itemWithTime = {
      ...newNews,
      createdAt: newNews.createdAt || new Date().toISOString(),
    };
    setNewsList((prev) => sortNewsDescending([itemWithTime, ...prev.filter((x) => x.id !== newNews.id)]));

    try {
      await saveNewsToFirestore(itemWithTime);
    } catch (err) {
      console.warn('Saved news locally, Firestore sync error:', err);
    }
  };

  // Admin: Update existing news / circular
  const handleUpdateNews = async (updatedNews: NewsItem) => {
    setNewsList((prev) =>
      sortNewsDescending(prev.map((item) => (item.id === updatedNews.id ? updatedNews : item)))
    );

    try {
      await saveNewsToFirestore(updatedNews);
    } catch (err) {
      console.warn('Updated news locally, Firestore sync error:', err);
    }
  };

  // Admin: Delete news / circular
  const handleDeleteNews = async (newsId: string) => {
    setNewsList((prev) => prev.filter((item) => item.id !== newsId));

    try {
      await deleteNewsFromFirestore(newsId);
    } catch (err) {
      console.warn('Deleted news locally, Firestore sync error:', err);
    }
  };

  // Public: Send contact message (Single write, 0 reads)
  const handleSaveContact = async (contact: {
    id: string;
    name: string;
    phone: string;
    email?: string;
    district?: string;
    subject?: string;
    message: string;
    photo?: string;
    createdAt: string;
  }) => {
    try {
      await saveContactToFirestore(contact);
    } catch (err) {
      console.warn('Saved contact locally / log:', err);
    }
  };

  const handleSelectNews = (news: NewsItem) => {
    setSelectedNews(news);
    navigateToTab('news');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // =========================================================================
  // Standalone One-Time Working Center Update View (/center-update)
  // Clean shareable link for members missing their working center name
  // =========================================================================
  if (currentTab === 'center_update') {
    return (
      <Suspense fallback={<TabLoadingFallback />}>
        <CenterUpdatePage onGoHome={handleExitAdmin} />
      </Suspense>
    );
  }

  if (currentTab === 'appointment_letter') {
    return (
      <Suspense fallback={<TabLoadingFallback />}>
        <PublicAppointmentLetterPage onGoHome={handleExitAdmin} />
      </Suspense>
    );
  }

  // =========================================================================
  // Standalone Administration View (mahasangh.in/admin or #admin)
  // Fully isolated from public navigation
  // =========================================================================
  if (currentTab === 'admin') {
    return (
      <Suspense fallback={<TabLoadingFallback />}>
        <AdminTab
          applications={applications}
          onApproveApplication={handleApproveApplication}
          onRejectApplication={handleRejectApplication}
          onDeleteApplication={handleDeleteApplication}
          onUpdateMember={handleUpdateMember}
          onAddNews={handleAddNews}
          onUpdateNews={handleUpdateNews}
          onDeleteNews={handleDeleteNews}
          govOrders={govOrders}
          setGovOrders={setGovOrders}
          newsList={newsList}
          latestBanners={latestBanners}
          onAddLatestBanner={handleAddLatestBanner}
          onDeleteLatestBanner={handleDeleteLatestBanner}
          onRefreshLatestBanners={handleRefreshLatestBanners}
          onFetchApplications={handleFetchAdminApplications}
          isLoadingApps={isLoadingAdminApps}
          onExitAdmin={handleExitAdmin}
        />
      </Suspense>
    );
  }

  const isOfficeBearersView =
    currentTab === 'office_bearers' ||
    currentTab === 'leadership' ||
    currentTab === 'division_leadership' ||
    currentTab === 'district_leadership' ||
    currentTab === 'appointments';

  const officeBearersInitialSection =
    currentTab === 'division_leadership'
      ? 'divisional'
      : currentTab === 'district_leadership'
        ? 'district_presidents'
        : currentTab === 'appointments'
          ? 'district_officials'
          : currentTab === 'leadership'
            ? 'central'
            : 'national';

  const isWingsView =
    currentTab === 'wings_33' ||
    currentTab === 'sambhaji_brigade' ||
    currentTab === 'women_leadership';

  const isGalleryView = currentTab === 'gallery' || currentTab === 'news';

  // =========================================================================
  // Public Website View
  // =========================================================================
  return (
    <div className="min-h-screen flex flex-col mss-theme-canvas text-[#1E293B] overflow-x-clip">
      <Header
        currentTab={currentTab}
        setCurrentTab={navigateToTab}
        onPrefetchTab={prefetchTabChunk}
      />

      {/* Transient book-page swipe indicator (visible only while actively dragging sideways) */}
      {bookSwipe.previewPage && bookSwipe.direction && (
        <div
          aria-hidden="true"
          className={`fixed top-1/2 -translate-y-1/2 z-40 pointer-events-none flex items-center gap-1.5 px-3.5 py-2 rounded-full mss-sapphire-showcase text-[#1E293B] shadow-lg border border-[#EA580C]/75 text-[13px] font-bold ${
            bookSwipe.direction === 'next' ? 'right-2.5' : 'left-2.5'
          }`}
        >
          {bookSwipe.direction === 'prev' && <ChevronLeft className="w-4 h-4 text-[#EA580C] shrink-0" />}
          <span className="whitespace-nowrap">
            {bookSwipe.direction === 'next' ? 'पुढील पान: ' : 'मागील पान: '}
            {bookSwipe.previewPage.label}
          </span>
          {bookSwipe.direction === 'next' && <ChevronRight className="w-4 h-4 text-[#EA580C] shrink-0" />}
        </div>
      )}

      <main
        ref={mainSwipeRef}
        className={`flex-1 touch-pan-y ${bookSwipe.turnAnimClass}`}
        style={
          bookSwipe.dragX !== 0
            ? {
                transform: `translate3d(${bookSwipe.dragX}px, 0, 0)`,
                transition: bookSwipe.isDragging ? 'none' : 'transform 180ms ease-out',
              }
            : undefined
        }
      >
        {(visitedTabs.home || currentTab === 'home') && (
          <div className={currentTab === 'home' ? 'block mhs-tab-enter' : 'hidden'}>
            <HomeTab
              setCurrentTab={navigateToTab}
              onSelectNews={handleSelectNews}
              newsList={newsList}
              latestBanners={latestBanners}
              registeredMembersCount={registeredMembersCount}
            />
          </div>
        )}

        <Suspense fallback={<TabLoadingFallback />}>
          {(visitedTabs.about || currentTab === 'about' || currentTab === 'objectives') && (
            <div className={currentTab === 'about' || currentTab === 'objectives' ? 'block mhs-tab-enter' : 'hidden'}>
              <AboutTab setCurrentTab={navigateToTab} />
            </div>
          )}
          {(visitedTabs.office_bearers ||
            visitedTabs.leadership ||
            visitedTabs.division_leadership ||
            visitedTabs.district_leadership ||
            visitedTabs.appointments ||
            isOfficeBearersView) && (
            <div className={isOfficeBearersView ? 'block mhs-tab-enter' : 'hidden'}>
              <AllOfficeBearersTab
                initialSection={officeBearersInitialSection}
                setCurrentTab={navigateToTab}
              />
            </div>
          )}
          {(visitedTabs.ideology_shivdharma || currentTab === 'ideology_shivdharma') && (
            <div className={currentTab === 'ideology_shivdharma' ? 'block mhs-tab-enter' : 'hidden'}>
              <IdeologyShivdharmaTab setCurrentTab={navigateToTab} />
            </div>
          )}
          {(visitedTabs.wings_33 ||
            visitedTabs.sambhaji_brigade ||
            visitedTabs.women_leadership ||
            isWingsView) && (
            <div className={isWingsView ? 'block mhs-tab-enter' : 'hidden'}>
              <Wings33Tab
                setCurrentTab={navigateToTab}
                initialSubView={
                  currentTab === 'sambhaji_brigade'
                    ? 'sambhaji_brigade'
                    : currentTab === 'women_leadership'
                      ? 'jijau_brigade'
                      : 'all_wings'
                }
              />
            </div>
          )}
          {(visitedTabs.initiatives || currentTab === 'initiatives') && (
            <div className={currentTab === 'initiatives' ? 'block mhs-tab-enter' : 'hidden'}>
              <InitiativesTab setCurrentTab={navigateToTab} />
            </div>
          )}
          {(visitedTabs.publications || currentTab === 'publications') && (
            <div className={currentTab === 'publications' ? 'block mhs-tab-enter' : 'hidden'}>
              <PublicationsTab />
            </div>
          )}
          {(visitedTabs.advisory || currentTab === 'advisory') && (
            <div className={currentTab === 'advisory' ? 'block mhs-tab-enter' : 'hidden'}>
              <AdvisoryBoardTab />
            </div>
          )}
          {(visitedTabs.gallery || visitedTabs.news || isGalleryView) && (
            <div className={isGalleryView ? 'block mhs-tab-enter' : 'hidden'}>
              <GalleryTab
                newsList={newsList}
                govOrders={govOrders}
                selectedNews={selectedNews}
                setSelectedNews={setSelectedNews}
                onRefreshNews={handleRefreshNews}
                isRefreshing={isRefreshingNews}
                initialSubTab={currentTab === 'news' ? 'press' : 'photos'}
              />
            </div>
          )}
          {(visitedTabs.blog || currentTab === 'blog') && (
            <div className={currentTab === 'blog' ? 'block mhs-tab-enter' : 'hidden'}>
              <BlogTab />
            </div>
          )}
          {(visitedTabs.membership || currentTab === 'membership') && (
            <div className={currentTab === 'membership' ? 'block mhs-tab-enter' : 'hidden'}>
              <MembershipTab
                applications={applications}
                registeredMembersCount={registeredMembersCount}
                onAddApplication={handleAddApplication}
                onMemberUpdated={(updatedMember) => {
                  setApplications((prev) => {
                    const exists = prev.some((a) => a.id === updatedMember.id);
                    const next = exists
                      ? prev.map((a) => (a.id === updatedMember.id ? { ...a, ...updatedMember } : a))
                      : [updatedMember, ...prev];
                    safeCacheApplications(next);
                    return next;
                  });
                }}
                onTrackRemote={handleTrackRemote}
                onPurgeLocalContact={handlePurgeLocalContact}
              />
            </div>
          )}
          {(visitedTabs.contact || currentTab === 'contact') && (
            <div className={currentTab === 'contact' ? 'block mhs-tab-enter' : 'hidden'}>
              <ContactTab onSaveContact={handleSaveContact} />
            </div>
          )}
          {(visitedTabs.privacy || currentTab === 'privacy') && (
            <div className={currentTab === 'privacy' ? 'block mhs-tab-enter' : 'hidden'}>
              <PrivacyPolicyTab />
            </div>
          )}
          {(visitedTabs.founder_profile || currentTab === 'founder_profile') && (
            <div className={currentTab === 'founder_profile' ? 'block mhs-tab-enter' : 'hidden'}>
              <FounderProfileTab setCurrentTab={navigateToTab} />
            </div>
          )}
        </Suspense>
      </main>

      <PageNavigationBar
        currentTab={currentTab}
        onNavigate={navigateToTab}
        onPrefetchTab={prefetchTabChunk}
      />
      <Footer setCurrentTab={navigateToTab} />
      <OfflineIndicator />
    </div>
  );
}

export default App;
