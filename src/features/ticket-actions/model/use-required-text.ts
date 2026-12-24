import { useRef, useState } from 'react';

/* Текстовое поле диалога: пустое обязательное отмечается ошибкой и получает фокус */
export function useRequiredText() {
  const [text, setText] = useState('');
  const [missing, setMissing] = useState('');
  const ref = useRef<HTMLTextAreaElement>(null);

  return {
    text,
    error: missing || undefined,
    control: {
      ref,
      value: text,
      onChange: (e: { target: { value: string } }) => {
        setText(e.target.value);
        setMissing('');
      },
    },
    reject: (message: string): false => {
      setMissing(message);
      ref.current?.focus();
      return false;
    },
  };
}
