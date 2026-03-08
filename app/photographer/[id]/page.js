import { getPhotographerById } from '../../lib/prisma-db'; 
import { notFound } from 'next/navigation';
import PhotographerClientWrapper from '../../components/PhotographerClientWrapper';

export default async function PhotographerPage({ params }) {
  const { id } = await params;
  
  // Récupération des données (incluant les médias grâce à la mise à jour Prisma)
  const photographer = await getPhotographerById(id);

  if (!photographer) {
    notFound();
  }

  return <PhotographerClientWrapper photographer={photographer} />;
}