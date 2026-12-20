import { useEffect, useRef, useState } from 'react';
import { getAdjacentPages, NavPageItem } from '../utils/pageNavigation';

interface UseBookPageSwipeOptions {
  currentTab: string;
  onNavigate: (tabId: string) => void;
  onPrefetchTab?: (tabId: string) => void;
  enabled?: boolean;
}

export interface BookSwipeState {
  /** Live horizontal drag offset in px while swiping (0 when idle) */
  dragX: number;
  /** Direction of the active swipe gesture */
  direction: 'next' | 'prev' | null;
  /** Adjacent page preview while dragging far enough */
  previewPage: NavPageItem | null;
  /** Transition class applied to <main> right after a page flip */
  turnAnimClass: string;
  /** Whether the user is actively dragging horizontally */
  isDragging: boolean;
}

const EDGE_GUARD_PX = 14;
const LOCK_DISTANCE_PX = 12;
const TRIGGER_DISTANCE_PX = 68;
const FLICK_DISTANCE_PX = 42;
const FLICK_VELOCITY = 0.45; // px/ms
const PREVIEW_THRESHOLD_PX = 24;
const MAX_DRAG_PX = 120;

function hasScrollableHorizontalAncestor(el: EventTarget | null, boundary: HTMLElement): boolean {
  let node = el instanceof HTMLElement ? el : null;
  while (node && node !== boundary && node !== document.body) {
    const tag = node.tagName.toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || node.isContentEditable) {
      return true;
    }
    if (
      node.dataset.noSwipe === 'true' ||
      node.classList.contains('no-swipe') ||
      node.classList.contains('admin-panel') ||
      node.getAttribute('role') === 'dialog'
    ) {
      return true;
    }
    const style = window.getComputedStyle(node);
    const overflowX = style.overflowX;
    if (
      (overflowX === 'auto' || overflowX === 'scroll') &&
      node.scrollWidth > node.clientWidth + 4
    ) {
      return true;
    }
    node = node.parentElement;
  }
  return false;
}

export function useBookPageSwipe(
  containerRef: React.RefObject<HTMLElement | null>,
  { currentTab, onNavigate, onPrefetchTab, enabled = true }: UseBookPageSwipeOptions
): BookSwipeState {
  const [dragX, setDragX] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev' | null>(null);
  const [previewPage, setPreviewPage] = useState<NavPageItem | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [turnAnimClass, setTurnAnimClass] = useState('');

  const startRef = useRef<{
    x: number;
    y: number;
    time: number;
    locked: 'none' | 'horizontal' | 'vertical';
  } | null>(null);
  const animTimerRef = useRef<number | null>(null);

  // Keep latest callbacks/tab inside refs so listeners don't rebind unnecessarily
  const currentTabRef = useRef(currentTab);
  const onNavigateRef = useRef(onNavigate);
  const onPrefetchRef = useRef(onPrefetchTab);
  currentTabRef.current = currentTab;
  onNavigateRef.current = onNavigate;
  onPrefetchRef.current = onPrefetchTab;

  useEffect(() => {
    return () => {
      if (animTimerRef.current !== null) {
        window.clearTimeout(animTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const container = containerRef.current;
    if (!container) return;

    const resetDrag = () => {
      startRef.current = null;
      setDragX(0);
      setDirection(null);
      setPreviewPage(null);
      setIsDragging(false);
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) {
        resetDrag();
        return;
      }
      const touch = e.touches[0];
      const viewportW = window.innerWidth || document.documentElement.clientWidth;
      // Preserve native OS edge back-swipe gestures
      if (touch.clientX <= EDGE_GUARD_PX || touch.clientX >= viewportW - EDGE_GUARD_PX) {
        startRef.current = null;
        return;
      }
      if (hasScrollableHorizontalAncestor(e.target, container)) {
        startRef.current = null;
        return;
      }
      startRef.current = {
        x: touch.clientX,
        y: touch.clientY,
        time: performance.now(),
        locked: 'none',
      };
    };

    const onTouchMove = (e: TouchEvent) => {
      const start = startRef.current;
      if (!start || e.touches.length !== 1) return;

      const touch = e.touches[0];
      const dx = touch.clientX - start.x;
      const dy = touch.clientY - start.y;
      const absX = Math.abs(dx);
      const absY = Math.abs(dy);

      if (start.locked === 'none') {
        if (absX < LOCK_DISTANCE_PX && absY < LOCK_DISTANCE_PX) return;
        if (absY > absX * 1.15) {
          start.locked = 'vertical';
          return;
        }
        start.locked = 'horizontal';
        const adjacent = getAdjacentPages(currentTabRef.current);
        onPrefetchRef.current?.(dx < 0 ? adjacent.next.id : adjacent.prev.id);
        setIsDragging(true);
      }

      if (start.locked !== 'horizontal') return;

      // Apply elastic resistance so dragging feels like turning a physical book page
      const clamped = Math.sign(dx) * Math.min(Math.abs(dx) * 0.65, MAX_DRAG_PX);
      const dir: 'next' | 'prev' = dx < 0 ? 'next' : 'prev';
      setDragX(clamped);
      setDirection(dir);

      if (absX >= PREVIEW_THRESHOLD_PX) {
        const adjacent = getAdjacentPages(currentTabRef.current);
        setPreviewPage(dir === 'next' ? adjacent.next : adjacent.prev);
      } else {
        setPreviewPage(null);
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      const start = startRef.current;
      if (!start) return;

      if (start.locked === 'horizontal' && e.changedTouches.length > 0) {
        const touch = e.changedTouches[0];
        const dx = touch.clientX - start.x;
        const dy = touch.clientY - start.y;
        const absX = Math.abs(dx);
        const absY = Math.abs(dy);
        const dt = Math.max(performance.now() - start.time, 1);
        const velocity = absX / dt;

        const shouldTurn =
          absX > absY * 1.5 &&
          (absX >= TRIGGER_DISTANCE_PX || (absX >= FLICK_DISTANCE_PX && velocity >= FLICK_VELOCITY));

        if (shouldTurn) {
          const adjacent = getAdjacentPages(currentTabRef.current);
          const dir: 'next' | 'prev' = dx < 0 ? 'next' : 'prev';
          const target = dir === 'next' ? adjacent.next : adjacent.prev;

          resetDrag();
          onNavigateRef.current(target.id);
          window.scrollTo({ top: 0, behavior: 'auto' });

          if (animTimerRef.current !== null) {
            window.clearTimeout(animTimerRef.current);
          }
          setTurnAnimClass(dir === 'next' ? 'mhs-page-turn-next' : 'mhs-page-turn-prev');
          animTimerRef.current = window.setTimeout(() => {
            setTurnAnimClass('');
            animTimerRef.current = null;
          }, 340);
          return;
        }
      }

      resetDrag();
    };

    const onTouchCancel = () => {
      resetDrag();
    };

    container.addEventListener('touchstart', onTouchStart, { passive: true });
    container.addEventListener('touchmove', onTouchMove, { passive: true });
    container.addEventListener('touchend', onTouchEnd, { passive: true });
    container.addEventListener('touchcancel', onTouchCancel, { passive: true });

    return () => {
      container.removeEventListener('touchstart', onTouchStart);
      container.removeEventListener('touchmove', onTouchMove);
      container.removeEventListener('touchend', onTouchEnd);
      container.removeEventListener('touchcancel', onTouchCancel);
    };
  }, [containerRef, enabled]);

  return {
    dragX,
    direction,
    previewPage,
    turnAnimClass,
    isDragging,
  };
}
