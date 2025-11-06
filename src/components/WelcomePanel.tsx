import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { btn, input } from '../ui/classes';

export default function WelcomePanel() {
  const [name, setName] = useLocalStorage<string>('username', '');
  const [temp, setTemp] = useState('');
  const save = () => { if (temp) { setName(temp); setTemp(''); } };

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <input className={input} placeholder="Twoje imię" value={temp} onChange={e => setTemp(e.target.value)} />
        <button className={btn} onClick={save}>Zapisz</button>
      </div>
      {name ? (
        <p className="text-gray-800">Witaj, <span className="font-semibold">{name}</span>!</p>
      ) : (
        <p className="text-gray-500">Wpisz imię, aby zobaczyć powitanie.</p>
      )}
    </div>
  );
}
