import { describe, expect, it } from 'vitest';
import type { Comment } from '@/entities/ticket';
import { emptyChatText, isSendable, isSubmitShortcut, visibleComments } from '../comments';
import { makeTicket } from '@/entities/ticket/testing';

const c = (id: number, internal: boolean): Comment => ({
  id,
  author: 1,
  text: 't',
  internal,
  at: '',
});

describe('комментарии', () => {
  it('служебные видят только сотрудники', () => {
    const list = [c(1, false), c(2, true)];
    expect(visibleComments(list, false).map(x => x.id)).toEqual([1]);
    expect(visibleComments(list, true).map(x => x.id)).toEqual([1, 2]);
  });
  it('пустой и пробельный текст не отправляется', () => {
    expect(isSendable('  \n ')).toBe(false);
    expect(isSendable(' привет ')).toBe(true);
  });
  it('отправка по Ctrl+Enter и Cmd+Enter, но не по Enter', () => {
    const key = { key: 'Enter', ctrlKey: false, metaKey: false };
    expect(isSubmitShortcut(key)).toBe(false);
    expect(isSubmitShortcut({ ...key, ctrlKey: true })).toBe(true);
    expect(isSubmitShortcut({ ...key, metaKey: true })).toBe(true);
    expect(isSubmitShortcut({ key: 'a', ctrlKey: true, metaKey: false })).toBe(false);
  });
});

describe('emptyChatText', () => {
  const ticket = makeTicket({ status: 'in_progress', applicant: 10, assignee: 20 });
  const text = (patch: Partial<typeof ticket>, meId: number, canComment = true) =>
    emptyChatText({ ticket: { ...ticket, ...patch }, canComment }, meId);

  it('называет собеседника по тому, кто смотрит', () => {
    expect(text({}, 10)).toBe('Пока тихо. Здесь можно уточнить детали с исполнителем.');
    expect(text({}, 20)).toBe('Пока тихо. Здесь можно уточнить детали с заявителем.');
    expect(text({}, 1)).toBe('Пока тихо. Здесь можно уточнить детали.');
  });

  it('без исполнителя и без права писать никого не зовёт', () => {
    expect(text({ status: 'new', assignee: null }, 10)).toBe(
      'Пока тихо. Здесь можно уточнить детали.',
    );
    expect(text({ status: 'closed' }, 10)).toBe('Комментариев нет.');
    expect(text({}, 30, false)).toBe('Комментариев нет.');
  });
});
