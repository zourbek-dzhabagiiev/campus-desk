import { useEffect, type RefObject } from 'react';
import { canAnimate, readMotionEnv } from '@/shared/lib/motion';

const MIN_VISIBLE = 160;

export function useRevealRoom(panel: RefObject<HTMLElement | null>, roomId: number | undefined) {
  useEffect(() => {
    if (roomId === undefined) return;
    /* Через кадр: при переходе из другого раздела каркас сначала прокручивает страницу вверх */
    const frame = requestAnimationFrame(() => {
      const el = panel.current;
      if (!el) return;
      const { top, bottom } = el.getBoundingClientRect();
      if (top < innerHeight - MIN_VISIBLE && bottom > MIN_VISIBLE) return;
      el.scrollIntoView({
        block: 'start',
        behavior: canAnimate(readMotionEnv()) ? 'smooth' : 'auto',
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [panel, roomId]);
}
