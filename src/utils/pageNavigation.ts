import { normalizeTabId } from './routes';

export interface NavPageItem {
  id: string;
  label: string;
}

export const MAIN_NAV_PAGES: readonly NavPageItem[] = [
  { id: 'home', label: 'मुख्य पृष्ठ' },
  { id: 'about', label: 'आमच्याविषयी' },
  { id: 'founder_profile', label: 'संस्थापक' },
  { id: 'office_bearers', label: 'पदाधिकारी' },
  { id: 'ideology_shivdharma', label: 'विचारधारा व शिवधर्म' },
  { id: 'wings_33', label: '33 कक्ष' },
  { id: 'initiatives', label: 'प्रमुख उपक्रम व प्रकल्प' },
  { id: 'publications', label: 'प्रकाशन व साहित्य' },
  { id: 'membership', label: 'सभासद नोंदणी' },
  { id: 'gallery', label: 'गॅलरी' },
  { id: 'blog', label: 'ब्लॉग व लेख' },
  { id: 'contact', label: 'संपर्क' },
] as const;

export interface AdjacentPagesResult {
  prev: NavPageItem;
  next: NavPageItem;
  currentIndex: number;
  totalPages: number;
}

const HOME_PAGE = MAIN_NAV_PAGES[0];
const ABOUT_PAGE = MAIN_NAV_PAGES[1];
const CONTACT_PAGE = MAIN_NAV_PAGES[MAIN_NAV_PAGES.length - 1];

export function getAdjacentPages(currentTab: string): AdjacentPagesResult {
  const normalized = normalizeTabId(currentTab);
  const effectiveTab =
    normalized === 'leadership' ||
    normalized === 'division_leadership' ||
    normalized === 'district_leadership' ||
    normalized === 'appointments' ||
    normalized === 'advisory'
      ? 'office_bearers'
      : normalized === 'sambhaji_brigade' || normalized === 'women_leadership'
        ? 'wings_33'
        : normalized === 'news'
          ? 'gallery'
          : normalized;

  const totalPages = MAIN_NAV_PAGES.length;

  if (effectiveTab === 'privacy') {
    return {
      prev: CONTACT_PAGE,
      next: HOME_PAGE,
      currentIndex: totalPages - 1,
      totalPages,
    };
  }

  const idx = MAIN_NAV_PAGES.findIndex((item) => item.id === effectiveTab);
  if (idx === -1) {
    return {
      prev: CONTACT_PAGE,
      next: ABOUT_PAGE,
      currentIndex: 0,
      totalPages,
    };
  }

  const prevIdx = (idx - 1 + totalPages) % totalPages;
  const nextIdx = (idx + 1) % totalPages;

  return {
    prev: MAIN_NAV_PAGES[prevIdx],
    next: MAIN_NAV_PAGES[nextIdx],
    currentIndex: idx,
    totalPages,
  };
}
