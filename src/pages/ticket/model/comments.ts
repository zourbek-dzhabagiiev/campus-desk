import type { Comment, Ticket } from '@/entities/ticket';
import { isTerminal, type TicketId, type UserId } from '@/shared/config';

/* Служебные комментарии заявитель не видит */
export const visibleComments = (comments: readonly Comment[], staff: boolean): Comment[] =>
  comments.filter(c => staff || !c.internal);

export interface ChatContext {
  ticket: Pick<Ticket, 'status' | 'applicant' | 'assignee'>;
  canComment: boolean;
}

/* Приглашение к разговору зовёт только того собеседника, который у заявки есть */
export function emptyChatText({ ticket, canComment }: ChatContext, meId: UserId): string {
  if (isTerminal(ticket) || !canComment) return 'Комментариев нет.';
  const lead = 'Пока тихо. Здесь можно уточнить детали';
  if (!ticket.assignee) return `${lead}.`;
  if (meId === ticket.assignee) return `${lead} с заявителем.`;
  if (meId === ticket.applicant) return `${lead} с исполнителем.`;
  return `${lead}.`;
}

/* Ключ черновика комментария в ui-prefs — id заявки */
export const commentDraftKey = (ticketId: TicketId): string => String(ticketId);

export const isSendable = (text: string): boolean => text.trim().length > 0;

export const isSubmitShortcut = (e: { key: string; ctrlKey: boolean; metaKey: boolean }): boolean =>
  e.key === 'Enter' && (e.ctrlKey || e.metaKey);
