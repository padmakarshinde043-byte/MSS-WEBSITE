import { normalizeTabId } from './routes';

export interface NavPageItem {
  id: string;
  label: string;
}

export const MAIN_NAV_PAGES: readonly NavPageItem[] = [
  { id: 'home', label: 'मुख्यपृष्ठ' },
  { id: 'about', label: 'आमच्याबद्दल' },
  { id: 'founder_profile', label: 'संस्थापक' },
  { id: 'office_bearers', label: 'सर्व पदाधिकारी' },
  { id: 'sambhaji_brigade', label: 'संभाजी ब्रिगेड' },
  { id: 'women_leadership', label: 'जिजाऊ ब्रिगेड' },
  { id: 'advisory', label: 'राज्य सल्लागार मंडळ' },
  { id: 'news', label: 'बातम्या' },
  { id: 'membership', label: 'सदस्यत्व नोंदणी' },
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
    normalized === 'appointments'
      ? 'office_bearers'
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
