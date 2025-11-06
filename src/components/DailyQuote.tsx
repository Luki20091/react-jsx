import { useState } from 'react';
import { useSessionStorage } from '../hooks/useSessionStorage';
import { btn, input as inputCls } from '../ui/classes';

export default function DailyQuote() {
  const [quote, setQuote] = useSessionStorage<string>('dailyQuote', 'Nigdy nie przestawaj się uczyć.');
  const [input, setInput] = useState('');

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
  <input className={`${inputCls} flex-1`} placeholder="Wpisz cytat dnia" value={input} onChange={e => setInput(e.target.value)} />
        <button className={btn} onClick={() => { if (input) { setQuote(input); setInput(''); } }}>Zapisz</button>
      </div>
      <blockquote className="text-gray-800 italic">„{quote}”</blockquote>
    </div>
  );
}
