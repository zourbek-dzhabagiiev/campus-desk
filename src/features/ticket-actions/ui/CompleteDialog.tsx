import { Dialog, Field, useToast } from '@/shared/ui';
import { type Ticket, useCompleteTicket, TicketLine } from '@/entities/ticket';
import { AfterPhotos } from './AfterPhotos';
import { useAfterPhotos } from '../model/use-after-photos';
import { useFinishAction } from '../model/use-finish-action';
import { useRequiredText } from '../model/use-required-text';

interface CompleteDialogProps {
  ticket: Ticket;
  /* Исполнитель отмечает «Готово», администратор — «Завершить работы» */
  byExecutor: boolean;
  onClose: () => void;
}

const EMPTY = 'Опишите, что сделано — заявитель увидит это при приёмке';

export function CompleteDialog({ ticket, byExecutor, onClose }: CompleteDialogProps) {
  const toast = useToast();
  const finish = useFinishAction();
  const complete = useCompleteTicket();
  const photos = useAfterPhotos(ticket.attachments.length);
  const field = useRequiredText();

  const submit = async () => {
    const resolution = field.text.trim();
    if (!resolution) return field.reject(EMPTY);
    const { ticket: fresh, failed } = await complete.mutateAsync({
      id: ticket.id,
      resolution,
      files: photos.picked.map(({ file }) => ({ file, name: file.name })),
    });
    if (failed.length) {
      toast(`Работы отмечены, но не все фото загрузились: ${failed.join(' ')}`);
      return;
    }
    finish(byExecutor ? 'Готово! Ждём подтверждения заявителя' : 'Работы завершены', fresh);
  };

  return (
    <Dialog
      title={byExecutor ? 'Готово' : 'Завершить работы'}
      ok={byExecutor ? 'Отметить «Готово»' : 'Завершить'}
      okIcon="check"
      cancel="Отмена"
      onSubmit={submit}
      onClose={onClose}
    >
      <TicketLine ticket={ticket} />
      <Field label={byExecutor ? 'Комментарий: что сделано' : 'Что сделано'} error={field.error}>
        {control => (
          <textarea
            {...control}
            className="inp"
            rows={3}
            maxLength={2000}
            placeholder="Например: заменил картридж смесителя, протечки нет"
            {...field.control}
          />
        )}
      </Field>
      <AfterPhotos picked={photos.picked} problems={photos.problems} onPick={photos.pick} />
    </Dialog>
  );
}
