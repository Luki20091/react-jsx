import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { btn, input } from '../ui/classes';

type Traveler = { surname: string; country: string; visitedCount: number };

export default function TravelerCard() {
  const [traveler, setTraveler] = useLocalStorage<Traveler>('traveler', {
    surname: 'Kowalski', country: 'Polska', visitedCount: 7,
  });
  const [surname, setSurname] = useState('');
  const [country, setCountry] = useState('');
  const [visited, setVisited] = useState('');

  const save = () => {
    if (!surname || !country || !visited) return;
    const n = Number(visited);
    if (!Number.isFinite(n)) return;
    setTraveler({ surname, country, visitedCount: n });
    setSurname(''); setCountry(''); setVisited('');
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <input className={input} placeholder="Nazwisko" value={surname} onChange={e => setSurname(e.target.value)} />
        <input className={input} placeholder="Kraj" value={country} onChange={e => setCountry(e.target.value)} />
        <input className={`${input} w-40`} placeholder="Liczba odwiedzonych miejsc" value={visited} onChange={e => setVisited(e.target.value)} />
        <button className={btn} onClick={save}>Zapisz</button>
      </div>
      <div className="text-gray-800">
        <p><span className="font-medium">Nazwisko:</span> {traveler.surname}</p>
        <p><span className="font-medium">Kraj:</span> {traveler.country}</p>
        <p><span className="font-medium">Odwiedzone miejsca:</span> {traveler.visitedCount}</p>
      </div>
    </div>
  );
}
