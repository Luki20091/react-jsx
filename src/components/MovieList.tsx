import { useState } from 'react';
import { useSessionStorage } from '../hooks/useSessionStorage';
import { btn, input } from '../ui/classes';

export default function MovieList() {
  const [movies, setMovies] = useSessionStorage<{ title: string; year: number }[]>(
    'movies',
    [
      { title: 'Inception', year: 2010 },
      { title: 'Interstellar', year: 2014 },
    ]
  );
  const [title, setTitle] = useState('');
  const [year, setYear] = useState('');

  const addMovie = () => {
    if (!title || !year) return;
    const n = Number(year);
    if (!Number.isFinite(n)) return;
    setMovies([...movies, { title, year: n }]);
    setTitle(''); setYear('');
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <input className={input} placeholder="Tytuł" value={title} onChange={e => setTitle(e.target.value)} />
        <input className={`${input} w-28`} placeholder="Rok" value={year} onChange={e => setYear(e.target.value)} />
        <button className={btn} onClick={addMovie}>Dodaj</button>
      </div>
      <ul className="list-disc pl-6 text-gray-800">
        {movies.map((m, i) => (
          <li key={i}>{m.title} ({m.year})</li>
        ))}
      </ul>
    </div>
  );
}
