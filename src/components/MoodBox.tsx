import { useMemo } from 'react';

type Props = { color: string };

export default function MoodBox({ color }: Props) {
  const moodLabel = useMemo(() => {
    const c = (color || '').toLowerCase();
    if (c.includes('red')) return 'Zły nastrój';
    if (c.includes('green')) return 'Spokojny nastrój';
    if (c.includes('yellow')) return 'Energia/ostrożność';
    if (c.includes('blue')) return 'Smutek/spokój';
    return 'Nastrój';
  }, [color]);

  return (
    <div className="flex items-center gap-4">
      <div className="h-16 w-16 rounded-lg border border-gray-200 shadow-inner" style={{ backgroundColor: color }} />
      <div>
        <p className="font-medium text-gray-900">{moodLabel}</p>
        <p className="text-sm text-gray-500">Kolor: {color}</p>
      </div>
    </div>
  );
}
