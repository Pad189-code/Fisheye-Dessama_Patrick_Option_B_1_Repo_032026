'use server';

import { updateMediaLikes } from './prisma-db';
import { revalidatePath } from 'next/cache';

export async function handleLikeAction(mediaId) {
  try {
    await updateMediaLikes(mediaId);
    
    // Optionnel : Force Next.js à rafraîchir les données en cache si nécessaire
    // revalidatePath('/photographer/[id]'); 
    
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
}