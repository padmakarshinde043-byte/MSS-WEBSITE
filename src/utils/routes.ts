/**
 * Clean client-side URL routing map & History API helpers.
 * Synchronizes all 12 main pages, standalone portals, and legacy aliases.
 */

const BASE_TITLE = 'मराठा सेवा संघ महाराष्ट्र राज्य';
const HOME_TITLE = 'मराठा सेवा संघ महाराष्ट्र राज्य | Maratha Seva Sangh';
const DEFAULT_DESCRIPTION =
  'मराठा सेवा संघ महाराष्ट्र राज्य अधिकृत पोर्टल — स्थापना 1 सप्टेंबर 1990 (अकोला), पंचसूत्री, 33 कक्ष, शिवधर्म, जिजाऊ सृष्टी, ऑनलाईन सदस्यत्व नोंदणी व पदाधिकारी निर्देशिका.';
const CANONICAL_ORIGIN = 'https://marathasewasangh.org';
const DEFAULT_OG_IMAGE = '/images/jijau-janmotsav-2027.jpg';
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
    tabId: 'about',
    path: '/about',
    title: `आमच्याविषयी — ${BASE_TITLE}`,
    description:
      'मराठा सेवा संघ स्थापना (1 सप्टेंबर 1990), नोंदणी क्रमांक, ध्येय व उद्दिष्टे, पंचसूत्री आणि 4-स्तरीय संघटनात्मक रचना.',
    aliases: ['/objectives'],
  },
  {
    tabId: 'founder_profile',
    path: '/founder',
    title: `संस्थापक — युगनायक शिवश्री पुरुषोत्तम खेडेकर | मराठा सेवा संघ`,
    description:
      'संस्थापक अध्यक्ष शिवश्री पुरुषोत्तम खेडेकर यांचा जीवनप्रवास, स्थापत्य अभियांत्रिकी व शासकीय सेवा अनुभव, वैचारिक योगदान, पुस्तके व भाषणे.',
    ogType: 'profile',
    ogImage: '/assets/aistudio/images__5__c6222ddd.jpeg',
    ogImageAlt: 'शिवश्री पुरुषोत्तम खेडेकर — संस्थापक अध्यक्ष, मराठा सेवा संघ',
    aliases: ['/president', '/rajyadhyaksha', '/purushottam-khedekar'],
  },
  {
    tabId: 'office_bearers',
    path: '/office-bearers',
    title: `पदाधिकारी — ${BASE_TITLE}`,
    description:
      'राज्य कार्यकारिणी, विभाग व जिल्हा कार्यकारिणी, 33 कक्षांचे प्रदेशाध्यक्ष, सल्लागार मंडळ व नियुक्ती पत्रे.',
    aliases: ['/sarva-padadhikari'],
  },
  {
    tabId: 'ideology_shivdharma',
    path: '/ideology-shivdharma',
    title: `विचारधारा व शिवधर्म — ${BASE_TITLE}`,
    description:
      'जिजाऊ, शिवराय, शंभूराजे, संत तुकाराम, फुले-शाहू-आंबेडकर प्रेरणा, 12 जानेवारी 2005 शिवधर्म प्रकटन, शिवध्वज व ग्रंथसंपदा.',
    aliases: ['/shivdharma', '/ideology'],
  },
  {
    tabId: 'wings_33',
    path: '/wings',
    title: `33 कक्ष — संभाजी ब्रिगेड व जिजाऊ ब्रिगेड | ${BASE_TITLE}`,
    description:
      'मराठा सेवा संघाचे सर्व 33 कक्ष, संभाजी ब्रिगेड व जिजाऊ ब्रिगेड संपूर्ण माहिती व कार्यविस्तार.',
    aliases: ['/33-wings', '/kaksha'],
  },
  {
    tabId: 'initiatives',
    path: '/projects',
    title: `प्रमुख उपक्रम व प्रकल्प — ${BASE_TITLE}`,
    description:
      'जिजाऊ सृष्टी (सिंदखेडराजा), 12 जानेवारी जिजाऊ जन्मोत्सव, बळीराजा संशोधन केंद्र (नागपूर), वधू-वर मेळावे, वसतिगृहे व व्यसनमुक्ती उपक्रम.',
    aliases: ['/initiatives', '/jijau-srushti', '/baliraja-kendra'],
  },
  {
    tabId: 'publications',
    path: '/publications',
    title: `प्रकाशन व साहित्य — ${BASE_TITLE}`,
    description:
      'जिजाई प्रकाशन (पुणे) पुस्तकांची यादी, मराठा मार्ग मुखपत्र, जिजाऊ संदेश व वार्षिक शिव-दिनदर्शिका.',
    aliases: ['/literature', '/jijai-prakashan', '/maratha-marg'],
  },
  {
    tabId: 'membership',
    path: '/membership',
    title: `सभासद नोंदणी — ${BASE_TITLE}`,
    description:
      'ऑनलाईन सभासद नोंदणी फॉर्म, आवडता कक्ष निवड, नियम व फायदे, अर्जाची स्थिती, अधिकृत यादी व डिजिटल ओळखपत्र PDF.',
  },
  {
    tabId: 'gallery',
    path: '/gallery',
    title: `गॅलरी व ताज्या घडामोडी — ${BASE_TITLE}`,
    description:
      'अधिवेशने, जिजाऊ जन्मोत्सव व सामाजिक उपक्रमांची फोटो व व्हिडिओ गॅलरी, प्रसिद्धी पत्रके व वृत्तपत्र कात्रणे.',
    aliases: ['/media'],
  },
  {
    tabId: 'blog',
    path: '/blog',
    title: `ब्लॉग व लेख — ${BASE_TITLE}`,
    description:
      'अभ्यासक, इतिहासकार व विचारवंतांचे विचारप्रवर्तक लेख, वाचक प्रतिक्रिया आणि प्रश्नोत्तरे.',
    aliases: ['/articles'],
  },
  {
    tabId: 'contact',
    path: '/contact',
    title: `संपर्क — ${BASE_TITLE}`,
    description:
      'मध्यवर्ती राज्य कार्यालय (अकोला) पत्ता व नकाशा, जिल्हानिहाय कार्यालये, हेल्पलाईन, ई-मेल व संपर्क फॉर्म.',
  },
  {
    tabId: 'leadership',
    path: '/leadership',
    title: `राज्य कार्यकारिणी — ${BASE_TITLE}`,
    aliases: ['/state-leadership'],
  },
  {
    tabId: 'sambhaji_brigade',
    path: '/sambhaji-brigade',
    title: `संभाजी ब्रिगेड (33 कक्ष) — ${BASE_TITLE}`,
    aliases: ['/sambhaji_brigade'],
  },
  {
    tabId: 'women_leadership',
    path: '/women-leadership',
    title: `जिजाऊ ब्रिगेड (33 कक्ष) — ${BASE_TITLE}`,
    aliases: ['/mahila-aghadi', '/women-wing', '/jijau-brigade'],
  },
  {
    tabId: 'division_leadership',
    path: '/division-leadership',
    title: `विभाग नेतृत्व — ${BASE_TITLE}`,
    aliases: ['/divisional-leadership', '/vibhag-netrutva'],
  },
  {
    tabId: 'district_leadership',
    path: '/district-leadership',
    title: `जिल्हा नेतृत्व — ${BASE_TITLE}`,
    aliases: ['/district_leadership'],
  },
  {
    tabId: 'appointments',
    path: '/appointments',
    title: `जिल्हा पदाधिकारी — ${BASE_TITLE}`,
  },
  {
    tabId: 'advisory',
    path: '/advisory',
    title: `राज्य सल्लागार मंडळ — ${BASE_TITLE}`,
    aliases: ['/advisory-board'],
  },
  {
    tabId: 'news',
    path: '/news',
    title: `बातम्या व प्रसिद्धी — ${BASE_TITLE}`,
  },
  {
    tabId: 'privacy',
    path: '/privacy-policy',
    title: `Privacy & Disclaimer Policy — ${BASE_TITLE}`,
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

export function resolveTabFromLocation(pathname?: string, hash?: string): string {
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
