import { getPhotographerById } from '../../lib/prisma-db'; 
import { notFound } from 'next/navigation';
// On remonte de 2 niveaux : un pour sortir de [id], un pour sortir de photographer
import PhotographerClientWrapper from '../../components/PhotographerClientWrapper';

export default async function PhotographerPage({ params }) {
  const { id } = await params;
  const photographer = await getPhotographerById(id);

  if (!photographer) notFound();

  return <PhotographerClientWrapper photographer={photographer} />;
}