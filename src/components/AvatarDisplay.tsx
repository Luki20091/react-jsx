type Props = { src: string; alt: string };

export default function AvatarDisplay({ src, alt }: Props) {
  return (
    <div className="flex items-center gap-4">
      <img src={src} alt={alt} className="h-16 w-16 rounded-full object-cover ring-2 ring-gray-200" />
      <div>
        <p className="font-medium text-gray-900">{alt}</p>
        <p className="text-sm text-gray-500">Adres: <span className="font-mono">{src}</span></p>
      </div>
    </div>
  );
}
