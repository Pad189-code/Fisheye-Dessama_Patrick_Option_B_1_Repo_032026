'use server';

import { prisma } from './prisma-db';

export async function handleLikeAction(mediaId) {
  if (!mediaId) return { success: false };

  try {
    await prisma.media.update({
      where: { id: parseInt(mediaId) },
      data: { likes: { increment: 1 } }
    });
    // On ne retourne que le succès sans forcer le serveur à recharger la page
    return { success: true };
  } catch (error) {
    console.error("Erreur action likes:", error);
    return { success: false };
  }
}