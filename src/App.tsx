import './App.css';
import { Card } from './ui/Card';
import UserProfile from './components/UserProfile';
import MovieList from './components/MovieList';
import MoodBox from './components/MoodBox';
import DailyQuote from './components/DailyQuote';
import WelcomePanel from './components/WelcomePanel';
import AvatarDisplay from './components/AvatarDisplay';
import PetProfile from './components/PetProfile';
import CarList from './components/CarList';
import GameCollection from './components/GameCollection';
import ShowUsernameButton from './components/ShowUsernameButton';
import TravelerCard from './components/TravelerCard';
import TeamList from './components/TeamList';
import ThemeBox from './components/ThemeBox';
import DynamicHeadline from './components/DynamicHeadline';
import PackingList from './components/PackingList';

export default function App() {
  return (
    <div className="max-w-6xl mx-auto py-10 px-4">
      <header className="mb-8">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">Zadanie 06.11.2025</h1>
        <p className="text-gray-600 mt-2">React + Vite + Tailwind CSS</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="1. UserProfile">
          <UserProfile nickname="Luki20091" age={19} bio="React lover, meet me: 127.0.0.1:street" />
        </Card>

        <Card title="2. MovieList" subtitle="sessionStorage">
          <MovieList />
        </Card>

        <Card title="3. MoodBox">
          <div className="space-y-3">
            <MoodBox color="red" />
            <MoodBox color="green" />
            <MoodBox color="blue" />
          </div>
        </Card>

        <Card title="4. DailyQuote" subtitle="sessionStorage">
          <DailyQuote />
        </Card>

        <Card title="5. WelcomePanel" subtitle="localStorage">
          <WelcomePanel />
        </Card>

        <Card title="6. AvatarDisplay">
          <AvatarDisplay src="src\assets\pngtree-cute-cat-avatar.jpg" alt="Awatar użytkownika: Ola" />
        </Card>

        <Card title="7. PetProfile" subtitle="localStorage">
          <PetProfile />
        </Card>

        <Card title="8. CarList + CarItem">
          <CarList cars={["Skoda Octavia", "BMW 3", "Audi A4"]} />
        </Card>

        <Card title="9. GameCollection" subtitle="localStorage">
          <GameCollection />
        </Card>

        <Card title="10. ShowUsernameButton">
          <ShowUsernameButton />
        </Card>

        <Card title="11. TravelerCard" subtitle="localStorage">
          <TravelerCard />
        </Card>

        <Card title="12. TeamList" subtitle="localStorage">
          <TeamList />
        </Card>

        <Card title="13. ThemeBox">
          <div className="space-y-3">
            <ThemeBox backgroundColor="#fef08a" />
            <ThemeBox backgroundColor="#bbf7d0" />
          </div>
        </Card>

        <Card title="14. DynamicHeadline">
          <DynamicHeadline text="To jest dynamiczny nagłówek H2" />
        </Card>

        <Card title="15. PackingList" subtitle="localStorage">
          <PackingList />
        </Card>
      </div>
    </div>
  );
}
