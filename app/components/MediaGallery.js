'use client';

import { useState, useMemo, useEffect, memo, useCallback, useRef } from 'react';
import Image from 'next/image';
import Lightbox from './Lightbox';
import { handleLikeAction } from '../lib/actions';

const StaticHeart = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="inline-block">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </svg>
);

const MediaCard = memo(({ media, index, onLike, onOpen }) => {
  const isVideo = !!media.video && (!media.image || media.image === 'no');
  const fileName = isVideo ? media.video : media.image;
  const mediaPath = `/${fileName}`;

  return (
    <article className="w-full max-w-[350px] mx-auto font-dm-sans">
      <div 
        className="relative w-full h-[350px] overflow-hidden rounded-md bg-gray-100 mb-2 cursor-pointer focus:ring-4 focus:ring-[#901C1C] outline-none group"
        onClick={() => onOpen(index)}
        onKeyDown={(e) => { if (e.key === 'Enter') onOpen(index); }}
        tabIndex="0"
        role="button"
        aria-label={`${media.title}, vue rapprochée`}
      >
        {!isVideo ? (
          <Image 
            src={mediaPath} 
            alt={media.title} 
            fill 
            sizes="350px" 
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            unoptimized
          />
        ) : (
          <div className="relative w-full h-full bg-black">
            <video 
              src={mediaPath} 
              className="w-full h-full object-cover" 
              muted 
              playsInline
              preload="metadata"
              aria-label={media.title}
            />
            <div className="absolute inset-0 bg-transparent" />
          </div>
        )}
      </div>

      <div className="flex justify-between items-center text-[#901C1C]">
        <h2 className="text-[24px] font-normal truncate max-w-[220px]">{media.title}</h2>
        <div className="flex items-center gap-1 text-[24px]">
          <span className="font-bold tabular-nums" aria-label={`${media.likes} j'aime`}>{media.likes}</span>
          <button 
            onClick={(e) => { e.stopPropagation(); onLike(media.id); }}
            className="hover:scale-125 transition-transform p-1 outline-none focus:ring-2 focus:ring-black rounded-full"
            aria-label="Liker ce média"
          >
            <StaticHeart />
          </button>
        </div>
      </div>
    </article>
  );
});

MediaCard.displayName = 'MediaCard';

export default function MediaGallery({ photographer, photographerPrice, photographerId }) {
  const [medias, setMedias] = useState(() => photographer?.medias || []);
  const [isOpen, setIsOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sortBy, setSortBy] = useState('popularite');
  
  const sortRef = useRef(null);
  const optionsRef = useRef([]);

  const sortOptions = [
    { value: 'popularite', label: 'Popularité' },
    { value: 'date', label: 'Date' },
    { value: 'titre', label: 'Titre' }
  ];

  useEffect(() => {
    if (photographer?.medias) setMedias(photographer.medias);
  }, [photographerId, photographer?.medias]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (sortRef.current && !sortRef.current.contains(e.target)) setIsSortOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSortKeyDown = (e) => {
    if (!isSortOpen) return;
    const focusable = optionsRef.current.filter(Boolean);
    const index = focusable.indexOf(document.activeElement);

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      focusable[(index + 1) % focusable.length].focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      focusable[(index - 1 + focusable.length) % focusable.length].focus();
    } else if (e.key === 'Escape') {
      setIsSortOpen(false);
      sortRef.current.querySelector('button').focus();
    }
  };

  const displayMedias = useMemo(() => {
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

  return (
    <div className="font-dm-sans">
      <div className="flex items-center gap-5 mb-14 relative z-50">
        <label id="sort-label" className="font-bold text-[18px]">Trier par</label>
        <div className="relative w-[170px]" ref={sortRef} onKeyDown={handleSortKeyDown}>
          <button
            id="sort-button"
            aria-haspopup="listbox"
            aria-expanded={isSortOpen}
            aria-labelledby="sort-label sort-button"
            onClick={() => setIsSortOpen(!isSortOpen)}
            className="flex items-center justify-between w-full bg-[#901C1C] text-white px-5 py-4 text-[18px] font-bold rounded-md outline-none focus:ring-4 focus:ring-black"
          >
            {sortOptions.find(o => o.value === sortBy).label}
            <span className={isSortOpen ? 'rotate-180' : ''} aria-hidden="true">▼</span>
          </button>
          {isSortOpen && (
            <ul role="listbox" aria-labelledby="sort-label" className="absolute top-full left-0 w-full bg-[#901C1C] text-white rounded-b-md shadow-xl border-t border-white/20">
              {sortOptions.filter(o => o.value !== sortBy).map((option, idx) => (
                <li key={option.value} role="none">
                  <button
                    ref={el => optionsRef.current[idx] = el}
                    role="option"
                    aria-selected={sortBy === option.value}
                    onClick={() => { setSortBy(option.value); setIsSortOpen(false); }}
                    className="w-full text-left px-5 py-4 hover:bg-[#DB8876] hover:text-black font-bold outline-none focus:bg-[#DB8876]"
                  >
                    {option.label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-[95px] gap-y-[30px] pb-32" aria-label="Galerie photo du photographe">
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

      <aside className="fixed bottom-0 right-0 md:right-[100px] bg-[#DB8876] px-8 py-4 rounded-t-lg flex items-center justify-between gap-10 font-bold text-[24px] z-40 min-w-[376px]" aria-label="Total des likes et tarif journalier">
        <div className="flex items-center gap-2">
          <span className="tabular-nums">{totalLikes}</span> 
          <span aria-hidden="true"><StaticHeart /></span>
        </div>
        <div>{photographerPrice}€ / jour</div>
      </aside>

      {isOpen && <Lightbox medias={displayMedias} startIndex={currentIndex} onClose={() => setIsOpen(false)} />}
    </div>
  );
}