import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { btn, input } from '../ui/classes';

type Pet = { name: string; species: string; age: number };

export default function PetProfile() {
  const [pet, setPet] = useLocalStorage<Pet>('pet', { name: 'Burek', species: 'dog', age: 3 });
  const [name, setName] = useState('');
  const [species, setSpecies] = useState('');
  const [age, setAge] = useState('');

  const save = () => {
    if (!name || !species || !age) return;
    const n = Number(age);
    if (!Number.isFinite(n)) return;
    setPet({ name, species, age: n });
    setName(''); setSpecies(''); setAge('');
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <input className={input} placeholder="Imię" value={name} onChange={e => setName(e.target.value)} />
        <input className={input} placeholder="Gatunek" value={species} onChange={e => setSpecies(e.target.value)} />
        <input className={`${input} w-28`} placeholder="Wiek" value={age} onChange={e => setAge(e.target.value)} />
        <button className={btn} onClick={save}>Zapisz</button>
      </div>
      <div className="text-gray-800">
        <p><span className="font-medium">Imię:</span> {pet.name}</p>
        <p><span className="font-medium">Gatunek:</span> {pet.species}</p>
        <p><span className="font-medium">Wiek:</span> {pet.age}</p>
      </div>
    </div>
  );
}
