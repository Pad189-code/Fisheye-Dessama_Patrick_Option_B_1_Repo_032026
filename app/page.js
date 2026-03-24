import { getAllPhotographers } from './lib/prisma-db';
import HomeClientWrapper from './components/HomeClientWrapper';

export default async function Home() {
  const photographers = await getAllPhotographers();

  return (
    // L'ID "main-content" permet au Skip Link du layout de cibler cette zone
    <main id="main-content" className="min-h-screen">
      <HomeClientWrapper photographers={photographers} />
    </main>
  );
}