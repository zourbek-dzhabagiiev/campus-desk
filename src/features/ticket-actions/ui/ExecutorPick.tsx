import { useId } from 'react';
import { Avatar } from '@/shared/ui';
import type { UserId } from '@/shared/config';
import { loadText, type ExecutorLoad } from '../model/executor-load';

interface ExecutorPickProps {
  rows: readonly ExecutorLoad[];
  /* Нынешний исполнитель: выбрать его же нельзя */
  current: UserId | null;
  picked: string;
  error: string;
  onPick: (id: string) => void;
}

export function ExecutorPick({ rows, current, picked, error, onPick }: ExecutorPickProps) {
  const errorId = useId();
  return (
    <fieldset
      role="radiogroup"
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? errorId : undefined}
    >
      <legend className="flabel">Исполнитель — первым самый свободный</legend>
      {error ? (
        <p className="err" id={errorId}>
          {error}
        </p>
      ) : null}
      <div className="pick">
        {rows.map(({ user, ...load }) => {
          const id = String(user.id);
          const isCurrent = id === String(current);
          return (
            <label key={id} className="pickc">
              <input
                type="radio"
                name="executor"
                value={id}
                disabled={isCurrent}
                checked={picked === id}
                onChange={() => onPick(id)}
              />
              <b>{user.name}</b>
              <Avatar name={user.name} />
              <small>{isCurrent ? 'Назначен сейчас' : loadText({ user, ...load })}</small>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
