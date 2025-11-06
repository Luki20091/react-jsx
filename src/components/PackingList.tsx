import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { btn, input } from '../ui/classes';

export default function PackingList() {
  const [items, setItems] = useLocalStorage<string[]>('packingList', ['Paszport', 'Ładowarka', 'Słuchawki']);
  const [item, setItem] = useState('');
  const add = () => { if (item) { setItems([...items, item]); setItem(''); } };

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <input className={input} placeholder="Dodaj rzecz" value={item} onChange={e => setItem(e.target.value)} />
        <button className={btn} onClick={add}>Dodaj</button>
      </div>
      <ul className="list-disc pl-6 text-gray-800">
        {items.map((it, i) => <li key={i}>{it}</li>)}
      </ul>
    </div>
  );
}
