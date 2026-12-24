import { describe, expect, it } from 'vitest';
import { scrollEdges } from '../scroll-edges';

const box = (scrollLeft: number, clientWidth = 300, scrollWidth = 500) => ({
  scrollLeft,
  clientWidth,
  scrollWidth,
});

describe('scrollEdges', () => {
  it('ничего не скрыто, когда всё помещается', () => {
    expect(scrollEdges(box(0, 300, 300))).toEqual({ start: false, end: false });
  });

  it('не реагирует на доли пикселя', () => {
    expect(scrollEdges(box(0, 300, 301))).toEqual({ start: false, end: false });
    expect(scrollEdges(box(199.5))).toEqual({ start: true, end: false });
  });

  it('помечает стороны со скрытым содержимым', () => {
    expect(scrollEdges(box(0))).toEqual({ start: false, end: true });
    expect(scrollEdges(box(100))).toEqual({ start: true, end: true });
    expect(scrollEdges(box(200))).toEqual({ start: true, end: false });
  });
});
