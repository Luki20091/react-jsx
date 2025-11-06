import CarItem from './CarItem';

export default function CarList({ cars = ['Toyota Corolla', 'Honda Civic', 'Ford Focus'] }: { cars?: string[] }) {
  return (
    <ul className="list-disc pl-6 text-gray-800">
      {cars.map((c, i) => <CarItem key={i} model={c} />)}
    </ul>
  );
}
