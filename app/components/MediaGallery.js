'use client';

import { useState, useMemo, useCallback, useEffect } from 'react';
import Image from 'next/image';
import Lightbox from './Lightbox';
import { handleLikeAction } from '../lib/actions';

const StaticHeart = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="inline-block" focusable="false">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </svg>
);

const MediaCard = ({ media, index, onLike, onOpen }) => {
  const isVideo = !!media.video && (media.image === 'no' || !media.image);
  const mediaPath = isVideo ? `/${media.video}` : `/${media.image}`;

  return (
    <article className="w-full max-w-[350px] mx-auto">
      <button 
        type="button"
        className="relative w-full h-[350px] overflow-hidden rounded-md bg-gray-100 mb-2 cursor-pointer focus-visible:ring-4 focus-visible:ring-[#901C1C] outline-none group border-none p-0"
        onClick={() => onOpen(index)}
        aria-label={`${media.title}, vue rapprochée`}
      >
        {!isVideo ? (
          <Image 
            src={mediaPath} 
            alt="" 
            fill 
            sizes="350px" 
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            unoptimized
          />
        ) : (
          <div className="relative w-full h-full bg-black">
            <video src={mediaPath} className="w-full h-full object-cover" muted />
          </div>
        )}
      </button>

      <div className="flex justify-between items-center text-[#901C1C]">
        <h2 className="text-[24px] font-normal truncate max-w-[220px]">{media.title}</h2>
        <div className="flex items-center gap-1 text-[24px]">
          <span className="font-bold tabular-nums">{media.likes}</span>
          <button 
            type="button"
            onClick={() => onLike(media.id)}
            className="hover:scale-125 transition-transform p-1 outline-none focus-visible:ring-2 focus-visible:ring-black rounded-full"
            aria-label={`Aimer ${media.title}`}
          >
            <StaticHeart />
          </button>
        </div>
      </div>
    </article>
  );
};

export default function MediaGallery({ photographer, photographerPrice }) {
  const [medias, setMedias] = useState(photographer?.medias || []);
  const [isOpen, setIsOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sortBy, setSortBy] = useState('popularite');

  useEffect(() => {
    if (photographer?.medias) setMedias(photographer.medias);
  }, [photographer]);

  const displayMedias = useMemo(() => {
    if (!medias.length) return [];
    const list = [...medias];
    if (sortBy === 'popularite') list.sort((a, b) => (b.likes || 0) - (a.likes || 0));
    else if (sortBy === 'date') list.sort((a, b) => new Date(b.date) - new Date(a.date));
    else if (sortBy === 'titre') list.sort((a, b) => (a.title || "").localeCompare(b.title || ""));
    return list;
  }, [sortBy, medias]);

  const totalLikes = useMemo(() => medias.reduce((acc, curr) => acc + (curr.likes || 0), 0), [medias]);

  const handleLike = useCallback(async (id) => {
    setMedias(prev => prev.map(m => m.id === id ? { ...m, likes: m.likes + 1 } : m));
    try { 
      await handleLikeAction(id); 
    } catch (err) { 
      setMedias(prev => prev.map(m => m.id === id ? { ...m, likes: m.likes - 1 } : m)); 
    }
  }, []);

  const sortOptions = [
    { id: 'popularite', label: 'Popularité' },
    { id: 'date', label: 'Date' },
    { id: 'titre', label: 'Titre' }
  ];

  return (
    <div className="font-dm-sans">
      {/* Menu de Tri */}
      <nav className="flex items-center gap-5 mb-14 relative z-50">
        <label id="sort-label" className="font-bold text-[18px]">Trier par</label>
        <div className="relative w-[170px]">
          <button
            id="sort-button"
            onClick={() => setIsSortOpen(!isSortOpen)}
            className="flex items-center justify-between w-full bg-[#901C1C] text-white px-5 py-4 text-[18px] font-bold rounded-md outline-none focus-visible:ring-4 focus-visible:ring-black"
            aria-haspopup="listbox"
            aria-labelledby="sort-label sort-button"
            aria-expanded={isSortOpen}
          >
            {sortOptions.find(o => o.id === sortBy)?.label}
            <span aria-hidden="true" className={`transition-transform ${isSortOpen ? 'rotate-180' : ''}`}>▼</span>
          </button>

          {isSortOpen && (
            <ul 
              className="absolute top-full left-0 w-full bg-[#901C1C] text-white rounded-b-md shadow-xl border-t border-white/20 overflow-hidden"
              role="listbox"
              aria-labelledby="sort-label"
            >
              {sortOptions.map((opt) => (
                <li key={opt.id} role="none">
                  <button
                    role="option"
                    aria-selected={sortBy === opt.id}
                    onClick={() => { setSortBy(opt.id); setIsSortOpen(false); }}
                    className="w-full text-left px-5 py-4 font-bold outline-none transition-colors
                              hover:bg-[#DB8876] hover:text-black 
                              focus-visible:bg-[#DB8876] focus-visible:text-black"
                  >
                    {opt.label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </nav>

      {/* Grille Médias */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-[95px] gap-y-[30px] pb-32">
        {displayMedias.map((media, index) => (
          <MediaCard 
            key={media.id} 
            media={media} 
            index={index} 
            onLike={handleLike} 
            onOpen={(idx) => { setCurrentIndex(idx); setIsOpen(true); }}
          />
        ))}
      </section>

      {/* Barre de Stats */}
      <aside className="fixed bottom-0 right-[100px] bg-[#DB8876] px-8 py-4 rounded-t-lg flex items-center gap-10 font-bold text-[24px] z-40 min-w-[300px]">
        <div className="flex items-center gap-2">
          <span>{totalLikes}</span> 
          <StaticHeart />
        </div>
        <div>{photographerPrice}€ / jour</div>
      </aside>

      {/* Lightbox */}
      {isOpen && displayMedias.length > 0 && (
        <Lightbox 
          medias={displayMedias} 
          startIndex={currentIndex} 
          onClose={() => setIsOpen(false)} 
        />
      )}
    </div>
  );
}