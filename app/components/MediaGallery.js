'use client';

import { useState, useMemo, useEffect, memo, useCallback } from 'react';
import Image from 'next/image';
import Lightbox from './Lightbox';
import { handleLikeAction } from '../lib/actions';

// Icône SVG stable pour éviter les flashs de rendu de police
const StaticHeart = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="inline-block">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </svg>
);

// Composant de carte mémoïsé
const MediaCard = memo(({ media, index, onLike, onOpen, isUpdating }) => {
  return (
    <article className="w-[350px]">
      <div 
        className="w-[350px] h-[351px] overflow-hidden rounded-md bg-gray-100 mb-2 cursor-pointer focus:ring-4 focus:ring-[#901C1C] outline-none"
        onClick={() => onOpen(index)}
        onKeyDown={(e) => { 
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault(); 
            onOpen(index);
          }
        }}
        tabIndex="0"
        role="button"
        aria-label={`${media.title}, closeup view`}
      >
{media.image && media.image !== 'no' ? (
  <div className="relative w-full h-full">
    <Image 
      src={`/${media.image}`} // Vérifiez que le chemin est correct
      alt={media.title} 
      fill 
      sizes="350px" 
      className="object-cover transition-transform hover:scale-105" 
      priority={index < 3} // Résout l'erreur LCP de votre console
      unoptimized={process.env.NODE_ENV === 'development'} // Force l'affichage sans optimisation en dev
    />
  </div>
) : (
  <video src={`/${media.video}`} className="w-full h-full object-cover" controls />
)}
      </div>

      <div className="flex justify-between items-center text-[#901C1C]">
        <h2 className="text-[24px] font-normal truncate max-w-[240px]">{media.title}</h2>
        <div className="flex items-center gap-1 text-[24px]">
          <span className="font-bold tabular-nums min-w-[1.5ch] text-right">{media.likes}</span>
          <button 
            onClick={() => onLike(media.id)}
            disabled={isUpdating}
            className="hover:scale-125 transition-transform active:scale-90 text-[#901C1C] outline-none focus:ring-2 focus:ring-[#901C1C] rounded-sm disabled:opacity-50"
            aria-label="likes"
          >
            <StaticHeart />
          </button>
        </div>
      </div>
    </article>
  );
});

MediaCard.displayName = 'MediaCard';

export default function MediaGallery({ initialMedias = [], photographerPrice, photographerId }) {
  const [medias, setMedias] = useState(initialMedias);
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sortBy, setSortBy] = useState('popularite');
  const [isUpdating, setIsUpdating] = useState(false);

useEffect(() => {
  // Cette ligne ne doit s'exécuter que si on change de photographe
  setMedias(initialMedias);
}, [photographerId]); // Utilisez l'ID du photographe plutôt que initialMedias pour plus de stabilité

const displayMedias = useMemo(() => {
  const list = [...medias];
  if (sortBy === 'popularite') list.sort((a, b) => (b.likes || 0) - (a.likes || 0));
  else if (sortBy === 'date') list.sort((a, b) => new Date(b.date) - new Date(a.date));
  else if (sortBy === 'titre') list.sort((a, b) => (a.title || "").localeCompare(b.title || ""));
  return list;
}, [sortBy, initialMedias]); // On ne dépend pas de 'medias' pour figer l'ordre au clic

  const totalLikes = useMemo(() => {
    return medias.reduce((acc, curr) => acc + (curr.likes || 0), 0);
  }, [medias]);

  const handleLike = useCallback(async (id) => {
    // Note: on utilise la mise à jour d'état fonctionnelle pour éviter la dépendance à 'isUpdating'
    setIsUpdating(true);
    
    setMedias(prev => prev.map(m => m.id === id ? { ...m, likes: m.likes + 1 } : m));

    try {
      await handleLikeAction(id, photographerId);
    } catch (err) {
      setMedias(prev => prev.map(m => m.id === id ? { ...m, likes: m.likes - 1 } : m));
    } finally {
      setIsUpdating(false);
    }
  }, [photographerId]);

  const openLightbox = useCallback((index) => {
    setCurrentIndex(index);
    setIsOpen(true);
  }, []);

  return (
    <>
      <div className="flex items-center gap-5 mb-14">
        <label htmlFor="sort-select" className="font-bold text-[18px]">Trier par</label>
        <select 
          id="sort-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="bg-[#901C1C] text-white px-5 py-3 rounded-md min-w-[170px] text-[18px] cursor-pointer outline-none focus:ring-4 focus:ring-black"
          aria-label="Trier par"
        >
          <option value="popularite">Popularité</option>
          <option value="date">Date</option>
          <option value="titre">Titre</option>
        </select>
      </div>

      <section className="grid grid-cols-3 gap-x-[95px] gap-y-[30px] pb-32">
        {displayMedias.map((media, index) => (
          <MediaCard 
            key={media.id} 
            media={media} 
            index={index} 
            onLike={handleLike} 
            onOpen={openLightbox}
            isUpdating={isUpdating}
          />
        ))}
      </section>

      <aside className="fixed bottom-0 right-[100px] bg-[#DB8876] px-8 py-4 rounded-t-lg flex items-center justify-between gap-10 font-bold text-[24px] text-black z-40 min-w-[376px]">
        <div className="flex items-center gap-2">
          <span>{totalLikes}</span> 
          <span className="text-[#901C1C]"><StaticHeart /></span>
        </div>
        <div>{photographerPrice}€ / jour</div>
      </aside>

      {isOpen && (
        <Lightbox medias={displayMedias} startIndex={currentIndex} onClose={() => setIsOpen(false)} />
      )}
    </>
  );
}