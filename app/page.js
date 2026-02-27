import { getAllPhotographers } from './lib/prisma-db';
import HomeClientWrapper from './components/HomeClientWrapper';

export default async function Home() {
  const photographers = await getAllPhotographers();

  return <HomeClientWrapper photographers={photographers} />;
}