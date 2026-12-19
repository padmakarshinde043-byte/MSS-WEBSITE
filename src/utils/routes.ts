/**
 * Clean client-side URL routing map & History API helpers.
 * Keeps browser address bar, Back/Forward navigation, document <title>,
 * and canonical link synchronized with every public and standalone page.
 */

const BASE_TITLE = 'मराठा सेवा संघ महाराष्ट्र राज्य';
const HOME_TITLE = 'मराठा सेवा संघ महाराष्ट्र राज्य | Maratha Seva Sangh';
const DEFAULT_DESCRIPTION =
  'मराठा सेवा संघ महाराष्ट्र राज्य अधिकृत पोर्टल — स्थापना 1 सप्टेंबर 1990 (अकोला), पंचसूत्री, 34 कक्ष, ऑनलाईन सदस्यत्व नोंदणी, डिजिटल ओळखपत्र, पदाधिकारी निर्देशिका व ताज्या घडामोडी.';
const CANONICAL_ORIGIN = 'https://marathasewasangh.org';
const DEFAULT_OG_IMAGE =
  '/assets/aistudio/614188938_1186133247055222_572344168419358640_n_6f5cc054.jpg';
const DEFAULT_OG_IMAGE_ALT = 'मराठा सेवा संघ महाराष्ट्र राज्य अधिकृत मानचिन्ह व बॅनर';

export interface RouteMeta {
  tabId: string;
  path: string;
  title: string;
  description?: string;
  ogType?: string;
  ogImage?: string;
  ogImageAlt?: string;
  noIndex?: boolean;
  aliases?: string[];
}

export const APP_ROUTES: RouteMeta[] = [
  {
    tabId: 'home',
    path: '/',
    title: HOME_TITLE,
    description: DEFAULT_DESCRIPTION,
    aliases: ['/home', '/index.html'],
  },
  {
    tabId: 'founder_profile',
    path: '/founder',
    title: `संस्थापक — युगनायक शिवश्री पुरुषोत्तम सूर्यभान खेडेकर | मराठा सेवा संघ`,
    description:
      'युगनायक शिवश्री पुरुषोत्तम सूर्यभान खेडेकर — संस्थापक अध्यक्ष, मराठा सेवा संघ (स्थापना 1 सप्टेंबर 1990, अकोला). संपूर्ण जीवनचरित्र, ऐतिहासिक वाटचाल, वैचारिक भूमिका, पंचसत्ता सिद्धांत, प्रबोधन कार्य व ग्रंथसंपदा.',
    ogType: 'profile',
    ogImage: '/assets/aistudio/images__5__c6222ddd.jpeg',
    ogImageAlt: `युगनायक शिवश्री पुरुषोत्तम सूर्यभान खेडेकर — संस्थापक अध्यक्ष, मराठा सेवा संघ`,
    aliases: ['/president', '/rajyadhyaksha', '/purushottam-khedekar'],
  },
  {
    tabId: 'about',
    path: '/about',
    title: `आमच्याबद्दल — ${BASE_TITLE}`,
    description:
      'मराठा सेवा संघ स्थापना (1 सप्टेंबर 1990), नोंदणी क्रमांक, पंचसूत्री, 34 कक्ष, 20 उद्दिष्टे आणि समाजविकास कार्याची सविस्तर माहिती.',
    aliases: ['/objectives'],
  },
  {
    tabId: 'office_bearers',
    path: '/office-bearers',
    title: `सर्व पदाधिकारी — ${BASE_TITLE}`,
    description:
      'मराठा सेवा संघ राष्ट्रीय, केंद्रीय, राज्यांचे प्रदेशाध्यक्ष, विभागीय अध्यक्ष, जिल्हाध्यक्ष, संभाजी ब्रिगेड, वीर भगतसिंग विद्यार्थी परिषद, डॉ. पंजाबराव देशमुख शिक्षक परिषद व जिजाऊ ब्रिगेड पदाधिकाऱ्यांची अधिकृत निर्देशिका.',
    aliases: ['/sarva-padadhikari'],
  },
  {
    tabId: 'leadership',
    path: '/leadership',
    title: `राज्य कार्यकारिणी — ${BASE_TITLE}`,
    description:
      'मराठा सेवा संघ महाराष्ट्र राज्य कार्यकारिणीतील पदाधिकाऱ्यांची अधिकृत निर्देशिका.',
    aliases: ['/state-leadership'],
  },
  {
    tabId: 'sambhaji_brigade',
    path: '/sambhaji-brigade',
    title: `संभाजी ब्रिगेड — ${BASE_TITLE}`,
    description:
      'संभाजी ब्रिगेड: संपूर्ण परिचय, स्थापना व पार्श्वभूमी, शिव-फुले-शाहू-आंबेडकर विचारधारा, प्रमुख सामाजिक उपक्रम, ऐतिहासिक आंदोलने, संघटनात्मक रचना व प्रश्नोत्तरे.',
    aliases: ['/sambhaji_brigade'],
  },
  {
    tabId: 'women_leadership',
    path: '/women-leadership',
    title: `जिजाऊ ब्रिगेड — ${BASE_TITLE}`,
    description:
      'जिजाऊ ब्रिगेड: स्त्री सक्षमीकरण, प्रबोधन आणि नेतृत्व चळवळ — स्थापना, विचारधारा, प्रमुख उपक्रम, संघटनात्मक रचना, प्रश्नोत्तरे आणि राज्य कार्यकारिणी पदाधिकाऱ्यांची अधिकृत यादी.',
    aliases: ['/mahila-aghadi', '/women-wing', '/jijau-brigade'],
  },
  {
    tabId: 'division_leadership',
    path: '/division-leadership',
    title: `विभाग नेतृत्व — ${BASE_TITLE}`,
    description:
      'मराठा सेवा संघ महाराष्ट्र राज्य विभागीय कार्यकारिणी व विभागीय समन्वयकांची अधिकृत यादी.',
    aliases: ['/divisional-leadership', '/vibhag-netrutva'],
  },
  {
    tabId: 'district_leadership',
    path: '/district-leadership',
    title: `जिल्हा नेतृत्व — ${BASE_TITLE}`,
    description:
      'महाराष्ट्रातील सर्व 34 जिल्ह्यांतील मराठा सेवा संघ जिल्हाध्यक्ष व जिल्हा सरचिटणीस यांची अधिकृत संपर्क निर्देशिका.',
    aliases: ['/district_leadership'],
  },
  {
    tabId: 'appointments',
    path: '/appointments',
    title: `जिल्हा पदाधिकारी — ${BASE_TITLE}`,
    description:
      'जिल्हा व तालुका कार्यकारिणी पदाधिकारी यादी आणि मराठा सेवा संघ महाराष्ट्र राज्य अधिकृत स्वाक्षरीयुक्त नियुक्ती पत्रे प्रणाली.',
  },
  {
    tabId: 'advisory',
    path: '/advisory',
    title: `राज्य सल्लागार मंडळ — ${BASE_TITLE}`,
    description:
      'मराठा सेवा संघ महाराष्ट्र राज्य सल्लागार मंडळ, मराठा न्यायदान कक्ष आणि मार्गदर्शक यांची अधिकृत माहिती.',
    aliases: ['/advisory-board'],
  },
  {
    tabId: 'news',
    path: '/news',
    title: `बातम्या — ${BASE_TITLE}`,
    description:
      'मराठा सेवा संघ महाराष्ट्र राज्य ताज्या घडामोडी, जिजाऊ जन्मोत्सव सोहळा, अधिवेशने, प्रबोधन उपक्रम व अधिकृत बातम्या वाचा.',
  },
  {
    tabId: 'membership',
    path: '/membership',
    title: `सदस्यत्व नोंदणी — ${BASE_TITLE}`,
    description:
      'मराठा सेवा संघ महाराष्ट्र राज्य ऑनलाईन सदस्यत्व नोंदणी, अर्जाची स्थिती तपासणी, अधिकृत सभासद यादी व डिजिटल ओळखपत्र (PDF).',
  },
  {
    tabId: 'contact',
    path: '/contact',
    title: `संपर्क — ${BASE_TITLE}`,
    description:
      'मराठा सेवा संघ महाराष्ट्र राज्य मुख्यालय अकोला पत्ता, अधिकृत संपर्क क्रमांक, ई-मेल व थेट संपर्क फॉर्म.',
  },
  {
    tabId: 'privacy',
    path: '/privacy-policy',
    title: `Privacy & Disclaimer Policy — ${BASE_TITLE}`,
    description:
      'मराठा सेवा संघ महाराष्ट्र राज्य वेबसाईट व अ‍ॅपचे गोपनीयता धोरण, माहिती स्त्रोत आणि अस्वीकरण.',
    aliases: ['/privacy', '/disclaimer'],
  },
  {
    tabId: 'admin',
    path: '/admin',
    title: `Admin Panel — ${BASE_TITLE}`,
    noIndex: true,
  },
  {
    tabId: 'center_update',
    path: '/center-update',
    title: `कार्यक्षेत्र अद्ययावत करा — ${BASE_TITLE}`,
    noIndex: true,
    aliases: ['/kendra-update', '/center_update'],
  },
  {
    tabId: 'appointment_letter',
    path: '/appointment-letter',
    title: `अधिकृत नियुक्तीपत्र — ${BASE_TITLE}`,
    noIndex: true,
    aliases: ['/appointment_letter'],
  },
];

const ROUTE_BY_TAB = new Map<string, RouteMeta>();
const TAB_BY_PATH = new Map<string, string>();

for (const route of APP_ROUTES) {
  ROUTE_BY_TAB.set(route.tabId, route);
  TAB_BY_PATH.set(route.path, route.tabId);
  if (route.aliases) {
    for (const alias of route.aliases) {
      TAB_BY_PATH.set(alias, route.tabId);
    }
  }
}

export function normalizeTabId(tabId: string): string {
  if (tabId === 'objectives') return 'about';
  return ROUTE_BY_TAB.has(tabId) ? tabId : 'home';
}

function getAppBasePrefix(): string {
  try {
    const raw = import.meta.env.BASE_URL || '/';
    const trimmed = raw.replace(/\/+$/, '');
    return trimmed && trimmed !== '/' ? trimmed : '';
  } catch {
    return '';
  }
}

function normalizePath(rawPath: string): string {
  const cleaned = (rawPath || '/').split('?')[0].split('#')[0].trim().toLowerCase();
  if (!cleaned || cleaned === '/') return '/';
  let withLeadingSlash = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  const basePrefix = getAppBasePrefix().toLowerCase();
  if (basePrefix && (withLeadingSlash === basePrefix || withLeadingSlash.startsWith(`${basePrefix}/`))) {
    withLeadingSlash = withLeadingSlash.slice(basePrefix.length) || '/';
  }
  return withLeadingSlash.replace(/\/+$/, '') || '/';
}

export function resolveTabFromLocation(
  pathname?: string,
  hash?: string
): string {
  if (typeof window === 'undefined' && pathname === undefined && hash === undefined) {
    return 'home';
  }
  const rawPath = pathname !== undefined ? pathname : window.location.pathname;
  const rawHash = hash !== undefined ? hash : window.location.hash;

  if (rawHash && rawHash.length > 1) {
    const hashSlug = rawHash.replace(/^#\/?/, '').trim();
    if (hashSlug) {
      const normalizedHashPath = normalizePath(hashSlug);
      const fromHash = TAB_BY_PATH.get(normalizedHashPath);
      if (fromHash) return fromHash;
    }
  }

  const normalized = normalizePath(rawPath);
  const fromPath = TAB_BY_PATH.get(normalized);
  if (fromPath) return fromPath;

  return 'home';
}

const RELOAD_EXEMPT_TABS = new Set<string>(['admin', 'center_update', 'founder_profile', 'appointment_letter']);

export function isPageReloadNavigation(): boolean {
  if (typeof window === 'undefined' || typeof performance === 'undefined') {
    return false;
  }
  try {
    if (typeof performance.getEntriesByType === 'function') {
      const entries = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
      if (entries && entries.length > 0) {
        return entries[0].type === 'reload';
      }
    }
    const legacyNav = (performance as unknown as { navigation?: { type?: number } }).navigation;
    if (legacyNav && typeof legacyNav.type === 'number') {
      return legacyNav.type === 1;
    }
  } catch {
    // Ignore unsupported navigation timing APIs
  }
  return false;
}

export function resolveInitialTabOnLoad(): string {
  const resolved = resolveTabFromLocation();
  if (isPageReloadNavigation() && !RELOAD_EXEMPT_TABS.has(resolved)) {
    return 'home';
  }
  return resolved;
}

export function getPathForTab(tabId: string): string {
  const normalized = normalizeTabId(tabId);
  return ROUTE_BY_TAB.get(normalized)?.path || '/';
}

export function getDocumentTitleForTab(tabId: string): string {
  const normalized = normalizeTabId(tabId);
  return ROUTE_BY_TAB.get(normalized)?.title || BASE_TITLE;
}

export function syncBrowserUrlForTab(
  tabId: string,
  mode: 'push' | 'replace' = 'push'
): void {
  if (typeof window === 'undefined' || !window.history) return;
  try {
    const normalizedTab = normalizeTabId(tabId);
    const targetPath = getPathForTab(normalizedTab);
    const currentPath = normalizePath(window.location.pathname);
    const hasHash = Boolean(window.location.hash);

    if (currentPath === targetPath && !hasHash) {
      return;
    }

    const basePrefix = getAppBasePrefix();
    const fullTargetPath =
      basePrefix
        ? targetPath === '/'
          ? `${basePrefix}/`
          : `${basePrefix}${targetPath}`
        : targetPath;

    const nextUrl =
      mode === 'replace' ? `${fullTargetPath}${window.location.search || ''}` : fullTargetPath;
    if (mode === 'replace') {
      window.history.replaceState({ tab: normalizedTab }, '', nextUrl);
    } else {
      window.history.pushState({ tab: normalizedTab }, '', nextUrl);
    }
  } catch {
    // Ignore history API restrictions in sandboxed contexts
  }
}

export function syncDocumentMetaForTab(tabId: string): void {
  if (typeof document === 'undefined') return;
  const normalizedTab = normalizeTabId(tabId);
  const route = ROUTE_BY_TAB.get(normalizedTab);
  const title = route?.title || HOME_TITLE;
  const description = route?.description || DEFAULT_DESCRIPTION;
  const path = route?.path || '/';
  const canonicalUrl = `${CANONICAL_ORIGIN}${path}`;

  document.title = title;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector<HTMLMetaElement>(selector);
    if (el) el.content = content;
  };

  const ogType = route?.ogType || 'website';
  const ogImage = route?.ogImage || DEFAULT_OG_IMAGE;
  const ogImageAlt = route?.ogImageAlt || DEFAULT_OG_IMAGE_ALT;

  setMeta('meta[name="title"]', title);
  setMeta('meta[name="description"]', description);
  setMeta('meta[property="og:type"]', ogType);
  setMeta('meta[property="og:title"]', title);
  setMeta('meta[property="og:description"]', description);
  setMeta('meta[property="og:url"]', canonicalUrl);
  setMeta('meta[property="og:image"]', ogImage);
  setMeta('meta[property="og:image:alt"]', ogImageAlt);
  setMeta('meta[name="twitter:title"]', title);
  setMeta('meta[name="twitter:description"]', description);
  setMeta('meta[name="twitter:image"]', ogImage);
  setMeta(
    'meta[name="robots"]',
    route?.noIndex
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  );

  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonical) {
    canonical.href = canonicalUrl;
  }
}
