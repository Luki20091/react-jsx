import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { btn, input } from '../ui/classes';

export default function GameCollection() {
  const [games, setGames] = useLocalStorage<{ title: string; genre: string }[]>(
    'games',
    [
      { title: 'The Witcher 3', genre: 'RPG' },
      { title: 'Counter-Strike 2', genre: 'FPS' },
    ]
  );
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('');

  const add = () => {
    if (!title || !genre) return;
    setGames([...games, { title, genre }]);
    setTitle(''); setGenre('');
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <input className={input} placeholder="Tytuł" value={title} onChange={e => setTitle(e.target.value)} />
        <input className={input} placeholder="Gatunek" value={genre} onChange={e => setGenre(e.target.value)} />
        <button className={btn} onClick={add}>Dodaj</button>
      </div>
      <ul className="list-disc pl-6 text-gray-800">
        {games.map((g, i) => (
          <li key={i} className="leading-7"><span className="font-medium">{g.title}</span> - <span className="text-gray-600">{g.genre}</span></li>
        ))}
      </ul>
    </div>
  );
}
