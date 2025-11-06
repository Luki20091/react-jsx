type Props = { nickname: string; age: number; bio: string };

export default function UserProfile({ nickname, age, bio }: Props) {
  return (
    <div className="space-y-1 text-gray-800">
      <p><span className="font-medium">Nick:</span> {nickname}</p>
      <p><span className="font-medium">Wiek:</span> {age}</p>
      <p><span className="font-medium">Bio:</span> {bio}</p>
    </div>
  );
}
