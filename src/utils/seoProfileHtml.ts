/**
 * Pure server-side HTML SEO metadata & Schema.org ProfilePage/Person injector
 * for मराठा सेवा संघ महाराष्ट्र राज्य.
 */

export const CANONICAL_ORIGIN = 'https://marathasevasangh.in';

export const FOUNDER_PROFILE_PATH = '/founder';
export const FOUNDER_PROFILE_ALIASES = new Set<string>([
  '/founder',
  '/president',
  '/rajyadhyaksha',
  '/purushottam-khedekar',
]);

export const FOUNDER_SEO_META = {
  canonicalUrl: `${CANONICAL_ORIGIN}${FOUNDER_PROFILE_PATH}`,
  photoUrl: `${CANONICAL_ORIGIN}/assets/aistudio/images__5__c6222ddd.jpeg`,
  title:
    'शिवश्री पुरुषोत्तमजी खेडेकर — संस्थापक अध्यक्ष | मराठा सेवा संघ महाराष्ट्र राज्य',
  description:
    'शिवश्री पुरुषोत्तमजी खेडेकर — संस्थापक अध्यक्ष, मराठा सेवा संघ महाराष्ट्र राज्य (स्थापना 22 जुलै 1990, अकोला). संस्थापक नेतृत्व परिचय, पंचसूत्री विचार व 31 कक्षांची कार्यप्रणाली.',
  photoAlt:
    'शिवश्री पुरुषोत्तमजी खेडेकर — संस्थापक अध्यक्ष, मराठा सेवा संघ महाराष्ट्र राज्य',
};

interface RouteSeoOverride {
  canonicalPath: string;
  title: string;
  description: string;
  ogType?: string;
  ogImage?: string;
  ogImageAlt?: string;
}

const ROUTE_SEO_OVERRIDES: Record<string, RouteSeoOverride> = {
  '/about': {
    canonicalPath: '/about',
    title: 'आमच्याबद्दल — मराठा सेवा संघ महाराष्ट्र राज्य',
    description:
      'मराठा सेवा संघ महाराष्ट्र राज्य स्थापना (22 जुलै 1990), नोंदणी क्रमांक, पंचसूत्री, 31 कक्ष व 20 उद्दिष्टांची सविस्तर माहिती.',
  },
  '/leadership': {
    canonicalPath: '/leadership',
    title: 'राज्य नेतृत्व — मराठा सेवा संघ महाराष्ट्र राज्य',
    description:
      'मराठा सेवा संघ महाराष्ट्र राज्य कार्यकारिणीची अधिकृत यादी.',
  },
  '/women-leadership': {
    canonicalPath: '/women-leadership',
    title: 'महिला आघाडी (जिजाऊ ब्रिगेड) — मराठा सेवा संघ महाराष्ट्र राज्य',
    description:
      'मराठा सेवा संघ महाराष्ट्र राज्य महिला आघाडी / जिजाऊ ब्रिगेड राज्य कार्यकारिणी व पदाधिकाऱ्यांची अधिकृत यादी.',
  },
  '/division-leadership': {
    canonicalPath: '/division-leadership',
    title: 'विभाग नेतृत्व — मराठा सेवा संघ महाराष्ट्र राज्य',
    description:
      'मराठा सेवा संघ महाराष्ट्र राज्य विभागीय कार्यकारिणी व विभागीय समन्वयकांची अधिकृत यादी.',
  },
  '/district-leadership': {
    canonicalPath: '/district-leadership',
    title: 'जिल्हा नेतृत्व — मराठा सेवा संघ महाराष्ट्र राज्य',
    description:
      'महाराष्ट्रातील सर्व 34 जिल्ह्यांतील मराठा सेवा संघ जिल्हाध्यक्ष व जिल्हा सरचिटणीस यांची अधिकृत संपर्क निर्देशिका.',
  },
  '/appointments': {
    canonicalPath: '/appointments',
    title: 'जिल्हा पदाधिकारी — मराठा सेवा संघ महाराष्ट्र राज्य',
    description:
      'जिल्हा व तालुका कार्यकारिणी पदाधिकारी यादी आणि मराठा सेवा संघ महाराष्ट्र राज्य अधिकृत नियुक्ती पत्रे प्रणाली.',
  },
  '/advisory': {
    canonicalPath: '/advisory',
    title: 'राज्य सल्लागार मंडळ — मराठा सेवा संघ महाराष्ट्र राज्य',
    description:
      'मराठा सेवा संघ महाराष्ट्र राज्य सल्लागार मंडळ आणि मराठा न्यायदान कक्ष सल्लागार यांची अधिकृत माहिती.',
  },
  '/news': {
    canonicalPath: '/news',
    title: 'बातम्या — मराठा सेवा संघ महाराष्ट्र राज्य',
    description:
      'मराठा सेवा संघ महाराष्ट्र राज्य ताज्या घडामोडी, जिजाऊ जन्मोत्सव सोहळा, अधिवेशने व अधिकृत बातम्या वाचा.',
  },
  '/circulars': {
    canonicalPath: '/circulars',
    title: 'शासन निर्णय व परिपत्रके — मराठा सेवा संघ महाराष्ट्र राज्य',
    description:
      'मराठा सेवा संघ महाराष्ट्र राज्य अधिकृत परिपत्रके, माहितीपत्रके व उपयुक्त शासन निर्णय (GR) PDF स्वरूपात डाऊनलोड करा.',
  },
  '/membership': {
    canonicalPath: '/membership',
    title: 'सदस्यत्व नोंदणी — मराठा सेवा संघ महाराष्ट्र राज्य',
    description:
      'मराठा सेवा संघ महाराष्ट्र राज्य ऑनलाईन सदस्यत्व नोंदणी, अर्जाची स्थिती तपासणी, अधिकृत सभासद यादी व डिजिटल ओळखपत्र (PDF).',
  },
  '/contact': {
    canonicalPath: '/contact',
    title: 'संपर्क — मराठा सेवा संघ महाराष्ट्र राज्य',
    description:
      'मराठा सेवा संघ महाराष्ट्र राज्य मुख्यालय अकोला पत्ता, अधिकृत फोन क्रमांक, ई-मेल व थेट संपर्क फॉर्म.',
  },
  '/privacy-policy': {
    canonicalPath: '/privacy-policy',
    title: 'Privacy & Disclaimer Policy — मराठा सेवा संघ महाराष्ट्र राज्य',
    description:
      'मराठा सेवा संघ महाराष्ट्र राज्य वेबसाईटचे गोपनीयता धोरण, माहिती स्त्रोत आणि अस्वीकरण.',
  },
};

function normalizePathname(rawPathname: string): string {
  const cleaned = String(rawPathname || '/')
    .split('?')[0]
    .split('#')[0]
    .trim()
    .toLowerCase();
  if (!cleaned || cleaned === '/') return '/';
  const withSlash = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  return withSlash.replace(/\/+$/, '') || '/';
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function buildFounderProfileJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${FOUNDER_SEO_META.canonicalUrl}#profilepage`,
    url: FOUNDER_SEO_META.canonicalUrl,
    name: FOUNDER_SEO_META.title,
    description: FOUNDER_SEO_META.description,
    inLanguage: ['mr-IN', 'en-IN'],
    isPartOf: {
      '@id': `${CANONICAL_ORIGIN}/#website`,
    },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      '@id': `${CANONICAL_ORIGIN}/#founder-photo`,
      url: FOUNDER_SEO_META.photoUrl,
      contentUrl: FOUNDER_SEO_META.photoUrl,
      caption: FOUNDER_SEO_META.photoAlt,
    },
    mainEntity: {
      '@type': 'Person',
      '@id': `${CANONICAL_ORIGIN}/#founder`,
      name: 'शिवश्री पुरुषोत्तमजी खेडेकर',
      alternateName: [
        'पुरुषोत्तम खेडेकर',
        'Purushottam Khedekar',
        'Shivshri Purushottamji Khedekar',
      ],
      jobTitle: 'संस्थापक अध्यक्ष — मराठा सेवा संघ महाराष्ट्र राज्य',
      description:
        'शिवश्री पुरुषोत्तमजी खेडेकर — संस्थापक अध्यक्ष, मराठा सेवा संघ महाराष्ट्र राज्य (स्थापना 22 जुलै 1990, अकोला).',
      image: {
        '@type': 'ImageObject',
        '@id': `${CANONICAL_ORIGIN}/#founder-photo`,
        url: FOUNDER_SEO_META.photoUrl,
        contentUrl: FOUNDER_SEO_META.photoUrl,
        caption: FOUNDER_SEO_META.photoAlt,
      },
      url: FOUNDER_SEO_META.canonicalUrl,
      worksFor: {
        '@id': `${CANONICAL_ORIGIN}/#organization`,
      },
      affiliation: {
        '@id': `${CANONICAL_ORIGIN}/#organization`,
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'सिव्हिल लाईन्स परिसर, मुख्यालय अकोला',
        addressLocality: 'अकोला',
        addressRegion: 'महाराष्ट्र',
        postalCode: '444001',
        addressCountry: 'IN',
      },
      nationality: 'Indian',
    },
  };
}

function buildFounderPreHydrationMain(): string {
  return `<main class="mhs-seo-sr">
        <article itemscope itemtype="https://schema.org/Person">
          <h1 itemprop="name">शिवश्री पुरुषोत्तमजी खेडेकर</h1>
          <p itemprop="jobTitle">संस्थापक अध्यक्ष — मराठा सेवा संघ महाराष्ट्र राज्य</p>
          <p>नोंदणी क्र. महाराष्ट्र - 3038 - अकोला (दि. 31/08/1990) | एफ-2238, अकोला (दि. 20/11/1990)</p>
          <p>
            दि. 22 जुलै 1990 रोजी अकोला येथे मराठा सेवा संघाची स्थापना करून पंचसूत्री व 31 कक्षांद्वारे बहुजन हिताय - बहुजन सुखाय चळवळीचा पाया रचणारे संस्थापक नेतृत्व.
          </p>
          <nav aria-label="मराठा सेवा संघ प्रमुख दुवे">
            <ul>
              <li><a href="/">मुख्य पान — मराठा सेवा संघ महाराष्ट्र राज्य</a></li>
              <li><a href="/leadership">राज्य नेतृत्व व राज्य कार्यकारिणी</a></li>
              <li><a href="/district-leadership">जिल्हा नेतृत्व</a></li>
              <li><a href="/membership">ऑनलाईन सदस्यत्व नोंदणी</a></li>
            </ul>
          </nav>
        </article>
      </main>`;
}

function replaceMetaTag(html: string, pattern: RegExp, replacement: string): string {
  if (pattern.test(html)) {
    return html.replace(pattern, replacement);
  }
  return html;
}

export function applyRouteSeoToHtml(html: string, rawPathname: string): string {
  const pathname = normalizePathname(rawPathname);

  if (FOUNDER_PROFILE_ALIASES.has(pathname)) {
    const safeTitle = escapeHtmlAttr(FOUNDER_SEO_META.title);
    const safeDesc = escapeHtmlAttr(FOUNDER_SEO_META.description);
    const safeAlt = escapeHtmlAttr(FOUNDER_SEO_META.photoAlt);
    const safeUrl = escapeHtmlAttr(FOUNDER_SEO_META.canonicalUrl);
    const safePhoto = escapeHtmlAttr(FOUNDER_SEO_META.photoUrl);

    let out = html;
    out = replaceMetaTag(out, /<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
    out = replaceMetaTag(
      out,
      /<meta\s+name="title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="title" content="${safeTitle}" />`
    );
    out = replaceMetaTag(
      out,
      /<meta\s+name="description"[\s\S]*?content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${safeDesc}" />`
    );
    out = replaceMetaTag(
      out,
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${safeUrl}" />`
    );
    out = replaceMetaTag(
      out,
      /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:type" content="profile" />`
    );
    out = replaceMetaTag(
      out,
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${safeUrl}" />`
    );
    out = replaceMetaTag(
      out,
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${safeTitle}" />`
    );
    out = replaceMetaTag(
      out,
      /<meta\s+property="og:description"[\s\S]*?content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${safeDesc}" />`
    );
    out = replaceMetaTag(
      out,
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image" content="${safePhoto}" />`
    );
    out = replaceMetaTag(
      out,
      /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image:alt" content="${safeAlt}" />`
    );
    out = replaceMetaTag(
      out,
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${safeTitle}" />`
    );
    out = replaceMetaTag(
      out,
      /<meta\s+name="twitter:description"[\s\S]*?content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${safeDesc}" />`
    );
    out = replaceMetaTag(
      out,
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image" content="${safePhoto}" />`
    );

    const profileJsonLdScript = `<script type="application/ld+json" id="mhs-profile-ldjson">${JSON.stringify(
      buildFounderProfileJsonLd()
    )}</script>`;
    if (!out.includes('id="mhs-profile-ldjson"')) {
      out = out.replace(/<\/head>/i, `    ${profileJsonLdScript}\n  </head>`);
    }

    out = replaceMetaTag(
      out,
      /<main\s+class="mhs-seo-sr">[\s\S]*?<\/main>/i,
      buildFounderPreHydrationMain()
    );

    return out;
  }

  const routeOverride = ROUTE_SEO_OVERRIDES[pathname];
  if (!routeOverride) {
    return html;
  }

  const canonicalUrl = `${CANONICAL_ORIGIN}${routeOverride.canonicalPath}`;
  const safeTitle = escapeHtmlAttr(routeOverride.title);
  const safeDesc = escapeHtmlAttr(routeOverride.description);
  const safeUrl = escapeHtmlAttr(canonicalUrl);

  let out = html;
  out = replaceMetaTag(out, /<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
  out = replaceMetaTag(
    out,
    /<meta\s+name="title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="title" content="${safeTitle}" />`
  );
  out = replaceMetaTag(
    out,
    /<meta\s+name="description"[\s\S]*?content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${safeDesc}" />`
  );
  out = replaceMetaTag(
    out,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${safeUrl}" />`
  );
  out = replaceMetaTag(
    out,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${safeUrl}" />`
  );
  out = replaceMetaTag(
    out,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  out = replaceMetaTag(
    out,
    /<meta\s+property="og:description"[\s\S]*?content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  out = replaceMetaTag(
    out,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  out = replaceMetaTag(
    out,
    /<meta\s+name="twitter:description"[\s\S]*?content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );

  return out;
}
