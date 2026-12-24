import { useEffect, type RefObject } from 'react';
import { scrollEdges } from './scroll-edges';

/* Помечает стороны горизонтальной ленты, за которыми есть скрытое; затухание рисует desk.css */
export function useScrollFade(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const { start, end } = scrollEdges(el);
      el.toggleAttribute('data-more-start', start);
      el.toggleAttribute('data-more-end', end);
    };
    const resize = new ResizeObserver(update);
    /* Элементы тоже под наблюдением: их ширина меняется без изменения размера ленты (веб-шрифт, счётчики) */
    [el, ...el.children].forEach(node => resize.observe(node));
    el.addEventListener('scroll', update, { passive: true });
    return () => {
      resize.disconnect();
      el.removeEventListener('scroll', update);
    };
  });
}
