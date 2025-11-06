import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { btn, input } from '../ui/classes';

export default function TeamList() {
  const [team, setTeam] = useLocalStorage<string[]>('teamMembers', ['Ania', 'Bartek', 'Celina']);
  const [name, setName] = useState('');
  const add = () => { if (name) { setTeam([...team, name]); setName(''); } };
  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <input className={input} placeholder="Imię członka" value={name} onChange={e => setName(e.target.value)} />
        <button className={btn} onClick={add}>Dodaj</button>
      </div>
      <ul className="list-disc pl-6 text-gray-800">
        {team.map((n, i) => <li key={i}>{n}</li>)}
      </ul>
    </div>
  );
}
