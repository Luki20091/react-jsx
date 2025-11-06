import { useState } from 'react';
import { btn } from '../ui/classes';

function safeParse(value: string | null): unknown {
  try { return value === null ? null : JSON.parse(value); } catch { return value; }
}

export default function ShowUsernameButton() {
  const [shown, setShown] = useState('');
  const show = () => {
    const raw = window.localStorage.getItem('username');
    const parsed = safeParse(raw);
    const value = typeof parsed === 'string' ? parsed : raw;
    const finalName = value || '(brak)';
    alert(`Zapisane imię: ${finalName}`);
    setShown(finalName);
  };
  return (
    <div className="space-y-2">
      <button className={btn} onClick={show}>Pokaż imię z localStorage</button>
      {shown && <p className="text-gray-800">Imię: <span className="font-semibold">{shown}</span></p>}
    </div>
  );
}
