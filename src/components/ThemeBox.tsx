export default function ThemeBox({ backgroundColor }: { backgroundColor: string }) {
  return (
    <div className="h-16 w-full rounded-md border border-gray-200 shadow-inner" style={{ backgroundColor }} />
  );
}
