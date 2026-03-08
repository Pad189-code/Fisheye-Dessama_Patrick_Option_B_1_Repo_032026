import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const prisma = new PrismaClient();

async function main() {
  console.log('--- Démarrage de l\'alimentation de la base ---');

  const photographersPath = path.resolve(__dirname, '../data/photographers.json');
  const mediasPath = path.resolve(__dirname, '../data/medias.json');

  if (!fs.existsSync(photographersPath) || !fs.existsSync(mediasPath)) {
    console.error('❌ ERREUR : Le dossier /data ou les fichiers JSON sont absents.');
    process.exit(1);
  }

  try {
    const photographersRaw = fs.readFileSync(photographersPath, 'utf-8').trim();
    const mediasRaw = fs.readFileSync(mediasPath, 'utf-8').trim();

    const photographersJson = JSON.parse(photographersRaw);
    const mediasJson = JSON.parse(mediasRaw);

    const photographers = Array.isArray(photographersJson) ? photographersJson : photographersJson.photographers;
    const medias = Array.isArray(mediasJson) ? mediasJson : (mediasJson.media || mediasJson.medias);

    // NETTOYAGE : Indispensable pour SQLite avant d'insérer
    console.log('Nettoyage des tables...');
    await prisma.media.deleteMany();
    await prisma.photographer.deleteMany();

    // INSERTION Photographes
    console.log(`Insertion de ${photographers.length} photographes...`);
    await prisma.photographer.createMany({ 
      data: photographers 
    });

    // INSERTION Médias avec sécurisation des champs image/video
    console.log(`Insertion de ${medias.length} médias...`);
    const formattedMedias = medias.map(m => ({
      id: m.id,
      photographerId: m.photographerId,
      title: m.title,
      image: m.image || 'no', // Sécurité si le champ est absent
      video: m.video || 'no', // Sécurité si le champ est absent
      likes: m.likes || 0,
      date: m.date,
      price: m.price
    }));

    await prisma.media.createMany({ 
      data: formattedMedias 
    });

    console.log('✅ Base SQLite alimentée avec succès !');

  } catch (error) {
    console.error('❌ Erreur lors de l\'insertion :');
    console.error(error.message);
    process.exit(1);
  }
}

main()
  .catch((e) => {
    console.error('❌ Erreur critique :', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });