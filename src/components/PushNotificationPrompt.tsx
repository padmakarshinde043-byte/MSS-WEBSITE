import React, { useEffect, useState, useRef, useMemo, useCallback } from 'react';
import { Bell, BellRing, CheckCheck, Clock, ExternalLink, RefreshCw, X } from 'lucide-react';
import {
  isPushSupported,
  getPushPermissionState,
  subscribeToPushNotifications,
  syncPushSubscriptionIfGranted,
  fetchPublicPushNotifications,
  PublicPushNotification,
} from '../utils/pushClient';

const ONETIME_PERMISSION_ASKED_KEY = 'mhs_push_onetime_asked_v1';
const READ_NOTIFICATION_IDS_KEY = 'mhs_push_read_ids_v1';
const MAX_STORED_READ_IDS = 200;

function readStoredReadIds(): Set<string> {
  try {
    if (typeof localStorage === 'undefined') return new Set();
    const raw = localStorage.getItem(READ_NOTIFICATION_IDS_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.filter((v): v is string => typeof v === 'string' && v.length > 0));
  } catch {
    return new Set();
  }
}

function saveStoredReadIds(ids: Set<string>): void {
  try {
    if (typeof localStorage === 'undefined') return;
    const arr = Array.from(ids).slice(-MAX_STORED_READ_IDS);
    localStorage.setItem(READ_NOTIFICATION_IDS_KEY, JSON.stringify(arr));
  } catch {
    // ignore storage quota issues
  }
}

function formatNotificationDateTime(iso: string): string {
  if (!iso) return '';
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return '';
  try {
    return dt.toLocaleString('mr-IN-u-nu-latn', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return dt.toLocaleString('en-IN');
  }
}

function getRouteLabel(url: string): string {
  switch (url) {
    case '/news':
      return 'बातम्या';
    case '/about':
      return 'आमच्याबद्दल व 34 कक्ष';
    case '/membership':
      return 'सदस्यत्व नोंदणी';
    case '/district-leadership':
      return 'जिल्हा नेतृत्व';
    case '/appointments':
      return 'जिल्हा पदाधिकारी';
    case '/leadership':
      return 'राज्य नेतृत्व';
    case '/contact':
      return 'संपर्क';
    default:
      return 'मुख्यपृष्ठ';
  }
}

interface HeaderPushBellButtonProps {
  onNavigatePath?: (path: string) => void;
}

/**
 * Top-right Header Notification Center:
 * Displays all sent Mahasangh notifications with Read (उघडलेले) and Unread (न उघडलेले)
 * badges, unread count indicator on the bell, filter tabs, and tap-to-open navigation.
 */
export const HeaderPushBellButton: React.FC<HeaderPushBellButtonProps> = ({ onNavigatePath }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<PublicPushNotification[]>([]);
  const [readIds, setReadIds] = useState<Set<string>>(() => readStoredReadIds());
  const [isLoading, setIsLoading] = useState(false);
  const [filterMode, setFilterMode] = useState<'all' | 'unread' | 'read'>('all');
  const containerRef = useRef<HTMLDivElement | null>(null);

  const loadInbox = useCallback(async (showSpinner = false) => {
    if (showSpinner) setIsLoading(true);
    try {
      const list = await fetchPublicPushNotifications();
      setNotifications(list);
    } finally {
      if (showSpinner) setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const w = window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout?: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let idleId: number | undefined;
    let initTimerId: number | undefined;
    if (typeof w.requestIdleCallback === 'function') {
      idleId = w.requestIdleCallback(() => loadInbox(false), { timeout: 1800 });
    } else {
      initTimerId = window.setTimeout(() => loadInbox(false), 1200);
    }

    const intervalId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        loadInbox(false);
      }
    }, 120_000);

    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        loadInbox(false);
      }
    };
    const onRefreshEvent = () => {
      loadInbox(false);
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('mahasangh_push_inbox_refresh', onRefreshEvent);
    return () => {
      if (idleId !== undefined) w.cancelIdleCallback?.(idleId);
      if (initTimerId !== undefined) window.clearTimeout(initTimerId);
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('mahasangh_push_inbox_refresh', onRefreshEvent);
    };
  }, [loadInbox]);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (ev: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(ev.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const unreadCount = useMemo(
    () => notifications.reduce((acc, item) => (readIds.has(item.id) ? acc : acc + 1), 0),
    [notifications, readIds]
  );

  const readCount = notifications.length - unreadCount;

  const visibleNotifications = useMemo(() => {
    if (filterMode === 'unread') return notifications.filter((n) => !readIds.has(n.id));
    if (filterMode === 'read') return notifications.filter((n) => readIds.has(n.id));
    return notifications;
  }, [notifications, readIds, filterMode]);

  const markAsRead = useCallback((id: string) => {
    setReadIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      saveStoredReadIds(next);
      return next;
    });
  }, []);

  const markAllAsRead = useCallback(() => {
    if (notifications.length === 0) return;
    setReadIds((prev) => {
      const next = new Set(prev);
      for (const n of notifications) {
        next.add(n.id);
      }
      saveStoredReadIds(next);
      return next;
    });
  }, [notifications]);

  const handleToggleOpen = () => {
    const nextOpen = !isOpen;
    setIsOpen(nextOpen);
    if (nextOpen) {
      loadInbox(notifications.length === 0);
    }
  };

  const handleNotificationClick = (item: PublicPushNotification) => {
    markAsRead(item.id);
    setIsOpen(false);
    if (onNavigatePath) {
      onNavigatePath(item.url || '/');
    } else if (item.url && item.url.startsWith('/')) {
      window.location.assign(item.url);
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative flex items-center justify-center shrink-0"
    >
      <button
        type="button"
        onClick={handleToggleOpen}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        title={
          unreadCount > 0
            ? `नोटिफिकेशन केंद्र (${unreadCount} न उघडलेले)`
            : 'सर्व नोटिफिकेशन पहा'
        }
        aria-label={
          unreadCount > 0
            ? `नोटिफिकेशन पहा — ${unreadCount} न उघडलेले`
            : 'सर्व नोटिफिकेशन पहा'
        }
        className={`relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] ${
          isOpen
            ? 'bg-[#FFF7ED] border-[#EA580C] text-[#C2410C] shadow-xs'
            : unreadCount > 0
              ? 'bg-[#FFF7ED] border-[#FDBA74] text-[#EA580C] hover:bg-[#FFEDD5]'
              : 'bg-white border-slate-200 text-[#1E293B] hover:border-[#EA580C]/50 hover:text-[#EA580C]'
        }`}
      >
        {unreadCount > 0 && (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-2 border-[#EA580C]/50 animate-ping pointer-events-none"
          />
        )}
        {unreadCount > 0 ? (
          <BellRing className="w-4 h-4 sm:w-5 sm:h-5 mss-bell-active" />
        ) : (
          <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
        )}

        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#EA580C] text-white text-[10px] font-black leading-none flex items-center justify-center border-2 border-white shadow-xs">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-label="नोटिफिकेशन यादी"
          className="fixed sm:absolute top-[74px] sm:top-12 right-2 left-2 sm:left-auto sm:right-0 sm:w-[395px] z-[95] rounded-2xl bg-white border border-[#E7E5E4] shadow-2xl overflow-hidden flex flex-col max-h-[78vh] sm:max-h-[540px]"
        >
          {/* Header */}
          <div className="mss-theme-hero text-[#0F172A] px-4 py-3 flex items-center justify-between gap-2 border-b border-[#EFE3D2]">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-[#FEF3C7] border border-[#F59E0B]/40 text-[#B45309] flex items-center justify-center shrink-0">
                <Bell className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h3 className="font-serifDevanagari text-sm font-extrabold leading-tight truncate text-[#0F172A]">
                  मराठा सेवा संघ नोटिफिकेशन
                </h3>
                <p className="text-[11px] text-[#475569] leading-tight mt-0.5">
                  एकूण {notifications.length} • न उघडलेले {unreadCount}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => loadInbox(true)}
                disabled={isLoading}
                title="रिफ्रेश करा"
                aria-label="नोटिफिकेशन रिफ्रेश करा"
                className="p-1.5 rounded-lg text-[#475569] hover:text-[#0F172A] hover:bg-white transition-colors cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="बंद करा"
                aria-label="नोटिफिकेशन पॅनेल बंद करा"
                className="p-1.5 rounded-lg text-[#475569] hover:text-[#0F172A] hover:bg-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Filter & Mark All Read Bar */}
          <div className="px-3 py-2 bg-[#FAF6F0] border-b border-[#E4D5C3] flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-1 text-[11px] font-bold">
              <button
                type="button"
                onClick={() => setFilterMode('all')}
                className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                  filterMode === 'all'
                    ? 'bg-[#592D0A] text-white'
                    : 'bg-white text-[#6B4C35] border border-[#E4D5C3] hover:bg-[#F5EDE3]'
                }`}
              >
                सर्व ({notifications.length})
              </button>
              <button
                type="button"
                onClick={() => setFilterMode('unread')}
                className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer flex items-center gap-1 ${
                  filterMode === 'unread'
                    ? 'bg-[#AC2D00] text-white'
                    : 'bg-white text-[#AC2D00] border border-[#FDE68A] hover:bg-[#FEF3C7]/60'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${filterMode === 'unread' ? 'bg-white' : 'bg-[#AC2D00]'}`} />
                न उघडलेले ({unreadCount})
              </button>
              <button
                type="button"
                onClick={() => setFilterMode('read')}
                className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                  filterMode === 'read'
                    ? 'bg-[#B04805] text-white'
                    : 'bg-white text-[#6B4C35] border border-[#E4D5C3] hover:bg-[#F5EDE3]'
                }`}
              >
                उघडलेले ({readCount})
              </button>
            </div>

            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllAsRead}
                className="text-[11px] font-extrabold text-[#592D0A] hover:text-[#AC2D00] flex items-center gap-1 cursor-pointer"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                सर्व वाचले
              </button>
            )}
          </div>

          {/* Notification List */}
          <div className="overflow-y-auto divide-y divide-[#F1EFEA] bg-white flex-1">
            {isLoading && notifications.length === 0 ? (
              <div className="py-10 px-4 text-center text-xs font-semibold text-[#6B4C35]">
                नोटिफिकेशन लोड होत आहेत...
              </div>
            ) : visibleNotifications.length === 0 ? (
              <div className="py-10 px-5 text-center">
                <div className="w-11 h-11 rounded-full bg-[#F5EDE3] text-[#B04805] flex items-center justify-center mx-auto mb-2.5">
                  <Bell className="w-5 h-5" />
                </div>
                <p className="text-sm font-bold text-[#592D0A]">
                  {filterMode === 'unread'
                    ? 'सर्व नोटिफिकेशन उघडून वाचले आहेत.'
                    : filterMode === 'read'
                      ? 'अद्याप कोणतेही नोटिफिकेशन उघडलेले नाही.'
                      : 'सध्या कोणतेही नोटिफिकेशन उपलब्ध नाही.'}
                </p>
                <p className="text-xs text-[#6B4C35] mt-1">
                  मराठा सेवा संघाच्या ताज्या सूचना व कार्यक्रम येथे दिसतील.
                </p>
              </div>
            ) : (
              visibleNotifications.map((item) => {
                const isRead = readIds.has(item.id);
                const formattedTime = formatNotificationDateTime(item.createdAt);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNotificationClick(item)}
                    className={`w-full text-left px-3.5 py-3 transition-colors cursor-pointer relative flex items-start gap-2.5 ${
                      isRead
                        ? 'bg-white hover:bg-[#FAF6F0]'
                        : 'bg-[#FEF3C7]/60 hover:bg-[#F3E2CA]'
                    }`}
                  >
                    {!isRead && (
                      <span
                        className="absolute left-0 top-0 bottom-0 w-1 bg-[#AC2D00]"
                        aria-hidden="true"
                      />
                    )}

                    <div className="pt-1 shrink-0">
                      {isRead ? (
                        <span
                          title="उघडलेले (Read)"
                          className="w-5 h-5 rounded-full bg-[#F5EDE3] border border-[#DCCAB5] text-[#B04805] flex items-center justify-center"
                        >
                          <CheckCheck className="w-3 h-3" />
                        </span>
                      ) : (
                        <span
                          title="न उघडलेले (Unread)"
                          className="w-5 h-5 rounded-full bg-[#AC2D00]/15 border border-[#AC2D00]/40 flex items-center justify-center"
                        >
                          <span className="w-2.5 h-2.5 rounded-full bg-[#AC2D00]" />
                        </span>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4
                          className={`text-xs sm:text-[13px] leading-snug break-words ${
                            isRead
                              ? 'font-bold text-[#6B4C35]'
                              : 'font-black text-[#592D0A]'
                          }`}
                        >
                          {item.title}
                        </h4>
                        <span
                          className={`shrink-0 text-[10px] font-extrabold px-1.5 py-0.5 rounded-md border ${
                            isRead
                              ? 'bg-[#F5EDE3] text-[#6B4C35] border-[#DCCAB5]'
                              : 'bg-[#AC2D00] text-white border-[#AC2D00]'
                          }`}
                        >
                          {isRead ? 'उघडलेले' : 'Unread'}
                        </span>
                      </div>

                      {item.body && (
                        <p
                          className={`text-xs mt-1 leading-relaxed break-words ${
                            isRead ? 'text-[#6B4C35]' : 'text-[#3D1E07] font-medium'
                          }`}
                        >
                          {item.body}
                        </p>
                      )}

                      <div className="mt-2 flex items-center justify-between gap-2 text-[10.5px] text-[#6B4C35]">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3 shrink-0" />
                          {formattedTime || 'ताजी सूचना'}
                        </span>
                        <span className="inline-flex items-center gap-1 font-bold text-[#592D0A]">
                          {getRouteLabel(item.url)}
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};

interface PushNotificationPromptProps {
  disabled?: boolean;
}

/**
 * One-Time Notification Permission Flow:
 * - If permission is already granted (e.g., via Android 13+ TWA app install permission),
 *   silently registers & syncs the push subscription in the background.
 * - Otherwise, asks for permission strictly ONCE on first app launch and records
 *   `mhs_push_onetime_asked_v1` so it never repeats.
 */
export const PushNotificationPrompt: React.FC<PushNotificationPromptProps> = ({ disabled = false }) => {
  const [visible, setVisible] = useState(false);
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (disabled || !isPushSupported()) return;

    const perm = getPushPermissionState();

    // If already granted (e.g., on TWA install or previous grant), sync silently without UI
    if (perm === 'granted') {
      try {
        localStorage.setItem(ONETIME_PERMISSION_ASKED_KEY, '1');
      } catch {}
      syncPushSubscriptionIfGranted().catch(() => {});
      return;
    }

    // If explicitly blocked/denied, mark asked and never prompt
    if (perm === 'denied') {
      try {
        localStorage.setItem(ONETIME_PERMISSION_ASKED_KEY, '1');
      } catch {}
      return;
    }

    // Strictly one-time check: if already prompted once, never prompt again
    try {
      if (localStorage.getItem(ONETIME_PERMISSION_ASKED_KEY) === '1') {
        return;
      }
    } catch {}

    let cancelled = false;
    const timer = window.setTimeout(() => {
      if (!cancelled && getPushPermissionState() === 'default') {
        setVisible(true);
      }
    }, 1200);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [disabled]);

  if (!visible || disabled) return null;

  const markAskedOnce = () => {
    try {
      localStorage.setItem(ONETIME_PERMISSION_ASKED_KEY, '1');
    } catch {}
  };

  const handleDeclineOnce = () => {
    markAskedOnce();
    setVisible(false);
  };

  const handleAllowOnce = async () => {
    setIsSubscribing(true);
    setFeedback(null);
    markAskedOnce();
    const result = await subscribeToPushNotifications();
    setIsSubscribing(false);
    if (result.ok) {
      setVisible(false);
    } else {
      setFeedback(result.reason || 'परवानगी मिळाली नाही.');
      window.setTimeout(() => setVisible(false), 2600);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="नोटिफिकेशन एकवेळ परवानगी"
      className="fixed inset-0 z-[95] bg-[#3B1504]/45 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-3 sm:p-4"
    >
      <div className="w-full max-w-[380px] rounded-2xl bg-white border border-[#E4D5C3] shadow-2xl p-5 text-[#3D1E07]">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#592D0A] text-[#F5D38E] flex items-center justify-center shrink-0 shadow-sm">
            <BellRing className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-serifDevanagari text-base font-extrabold text-[#592D0A] leading-snug">
                नोटिफिकेशन परवानगी (एकदाच)
              </h3>
              <button
                type="button"
                onClick={handleDeclineOnce}
                aria-label="बंद करा"
                className="text-[#64748B] hover:text-[#592D0A] p-0.5 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs sm:text-[13px] text-[#6B4C35] mt-1.5 leading-relaxed">
              मराठा सेवा संघ महाराष्ट्र राज्यच्या ताज्या घोषणा व महत्त्वाच्या सूचना थेट मोबाईलवर मिळवण्यासाठी एकदाच परवानगी द्या.
            </p>
            {feedback && (
              <p className="text-xs font-bold text-[#AC2D00] mt-2">{feedback}</p>
            )}
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleAllowOnce}
            disabled={isSubscribing}
            className="flex-1 bg-[#AC2D00] hover:bg-[#8F2500] text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl transition-colors cursor-pointer disabled:opacity-50"
          >
            {isSubscribing ? 'परवानगी सुरू होत आहे...' : 'परवानगी द्या (Allow)'}
          </button>
          <button
            type="button"
            onClick={handleDeclineOnce}
            disabled={isSubscribing}
            className="px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-[#592D0A] bg-[#F5EDE3] hover:bg-[#FEF3C7]/60 transition-colors cursor-pointer"
          >
            आता नको
          </button>
        </div>
      </div>
    </div>
  );
};
