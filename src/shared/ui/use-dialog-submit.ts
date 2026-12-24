import { useRef, useState, type FormEvent } from 'react';
import { dialogErrorText } from './dialog-error';

/* false — поле не прошло проверку и уже отмечено: диалог остаётся открытым */
export type DialogAction = () => unknown;

/* Отправка формы диалога: пока действие выполняется, повторные отправки игнорируются,
   исключение превращается в текст ошибки, успех закрывает диалог */
export function useDialogSubmit(action: DialogAction | undefined, close: () => void) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const running = useRef(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (running.current) return;
    setError('');
    running.current = true;
    setBusy(true);
    try {
      if ((await action?.()) === false) return;
    } catch (err) {
      const text = dialogErrorText(err);
      if (text) {
        setError(text);
        return;
      }
    } finally {
      running.current = false;
      setBusy(false);
    }
    close();
  };
  return { busy, error, submit };
}
