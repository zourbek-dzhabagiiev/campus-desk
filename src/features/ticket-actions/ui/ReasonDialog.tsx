import { Dialog, Field } from '@/shared/ui';
import {
  type Ticket,
  useCancelTicket,
  useRejectTicket,
  useReopenTicket,
  TicketLine,
} from '@/entities/ticket';
import { REASON_COPY, type ReasonKey } from '../model/action-copy';
import { useFinishAction } from '../model/use-finish-action';
import { useRequiredText } from '../model/use-required-text';

interface ReasonDialogProps {
  ticket: Ticket;
  kind: ReasonKey;
  onClose: () => void;
}

/* Отказ, «Отмена» исполнителя, переоткрытие и отмена заявки: один диалог с полем причины */
export function ReasonDialog({ ticket, kind, onClose }: ReasonDialogProps) {
  const copy = REASON_COPY[kind];
  const finish = useFinishAction();
  const reject = useRejectTicket();
  const reopen = useReopenTicket();
  const cancel = useCancelTicket();
  const field = useRequiredText();

  const run = { reject, exec_cancel: reject, reopen, cancel }[kind];

  const submit = async () => {
    const reason = field.text.trim();
    if (!reason && copy.empty) return field.reject(copy.empty);
    const fresh = await run.mutateAsync({ id: ticket.id, reason });
    finish(copy.done, fresh);
  };

  return (
    <Dialog
      title={copy.title}
      ok={copy.ok}
      cancel={copy.cancel ?? 'Отмена'}
      danger={copy.danger}
      onSubmit={submit}
      onClose={onClose}
    >
      <TicketLine ticket={ticket} />
      <Field label={copy.label} hint={copy.hint} error={field.error}>
        {control => (
          <textarea
            {...control}
            className="inp"
            rows={3}
            maxLength={copy.maxLength}
            placeholder={copy.placeholder}
            {...field.control}
          />
        )}
      </Field>
    </Dialog>
  );
}
