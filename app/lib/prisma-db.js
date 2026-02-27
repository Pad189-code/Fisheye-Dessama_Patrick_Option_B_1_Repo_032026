import { PrismaClient } from '@prisma/client';

// Empêche la création de multiples instances de Prisma en développement
const globalForPrisma = global;

export const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

/**
 * Récupère tous les photographes pour la page d'accueil
 */
export async function getAllPhotographers() {
  try {
    return await prisma.photographer.findMany();
  } catch (error) {
    console.error("Erreur lors de la récupération des photographes:", error);
    return [];
  }
}

/**
 * Récupère un photographe spécifique et ses médias pour sa page de profil
 */
export async function getPhotographerById(id) {
  try {
    return await prisma.photographer.findUnique({
      where: { id: parseInt(id) },
      include: { 
        medias: true 
      },
    });
  } catch (error) {
    console.error(`Erreur lors de la récupération du photographe ${id}:`, error);
    return null;
  }
}

/**
 * Met à jour le nombre de likes d'un média
 */
export async function updateMediaLikes(mediaId) {
  try {
    return await prisma.media.update({
      where: { id: parseInt(mediaId) },
      data: { likes: { increment: 1 } },
    });
  } catch (error) {
    console.error("Erreur lors de la mise à jour des likes:", error);
    throw error;
  }
}