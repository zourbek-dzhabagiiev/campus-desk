import { useState } from 'react';
import { Dialog } from '@/shared/ui';
import {
  type Ticket,
  useTickets,
  useAssignTicket,
  type Refs,
  placeOf,
  TicketLine,
} from '@/entities/ticket';
import { useUsers } from '@/entities/user';
import { executorLoad } from '../model/executor-load';
import { ExecutorPick } from './ExecutorPick';
import { useFinishAction } from '../model/use-finish-action';

interface AssignDialogProps {
  ticket: Ticket;
  refs: Refs;
  onClose: () => void;
}

function RosterState({ users, empty }: { users: ReturnType<typeof useUsers>; empty: boolean }) {
  if (users.isError) return <p className="err">Не удалось загрузить исполнителей.</p>;
  if (users.isPending) return <p className="small muted">Загружаем исполнителей…</p>;
  if (!empty) return null;
  return (
    <p className="small muted">
      Нет активных исполнителей. Выдайте роль «Исполнитель» в разделе «Пользователи».
    </p>
  );
}

export function AssignDialog({ ticket, refs, onClose }: AssignDialogProps) {
  const finish = useFinishAction();
  const assign = useAssignTicket();
  const users = useUsers();
  const tickets = useTickets();
  const [picked, setPicked] = useState<string>('');
  const [missing, setMissing] = useState('');

  const rows = executorLoad(users.data ?? [], tickets.data ?? []);

  const submit = async () => {
    const row = rows.find(r => String(r.user.id) === picked);
    if (!row) {
      if (!rows.length) throw new Error('Выберите исполнителя');
      setMissing('Выберите исполнителя');
      document.querySelector<HTMLInputElement>('input[name="executor"]:enabled')?.focus();
      return false;
    }
    const fresh = await assign.mutateAsync({ id: ticket.id, assigneeId: row.user.id });
    finish(`Исполнитель назначен: ${row.user.name}`, fresh);
  };

  return (
    <Dialog
      title={ticket.assignee ? 'Переназначить исполнителя' : 'Назначить исполнителя'}
      ok="Назначить"
      okIcon="user-plus"
      cancel="Отмена"
      wide
      onSubmit={submit}
      onClose={onClose}
    >
      <TicketLine ticket={ticket} extra={placeOf(ticket, refs.locations)} />
      <RosterState users={users} empty={rows.length === 0} />
      {rows.length > 0 && (
        <ExecutorPick
          rows={rows}
          current={ticket.assignee}
          picked={picked}
          error={missing}
          onPick={id => {
            setPicked(id);
            setMissing('');
          }}
        />
      )}
    </Dialog>
  );
}
