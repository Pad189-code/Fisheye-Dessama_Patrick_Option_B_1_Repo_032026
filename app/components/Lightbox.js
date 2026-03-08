'use client';

import { useEffect, useCallback, useRef, useState } from 'react';
import Image from 'next/image';

export default function Lightbox({ medias, startIndex, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(startIndex);
  const nextButtonRef = useRef(null);
  const prevButtonRef = useRef(null);
  const closeButtonRef = useRef(null);

  if (!medias || medias.length === 0) return null;

  const currentMedia = medias[currentIndex];
  const fileName = currentMedia?.image !== 'no' ? currentMedia?.image : currentMedia?.video;
  const mediaPath = `/${fileName}`;

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % medias.length);
  }, [medias.length]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + medias.length) % medias.length);
  }, [medias.length]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      
      if (e.key === 'Tab') {
        const focusable = [prevButtonRef.current, nextButtonRef.current, closeButtonRef.current].filter(Boolean);
        const index = focusable.indexOf(document.activeElement);
        if (e.shiftKey && index === 0) { e.preventDefault(); focusable[focusable.length - 1].focus(); }
        else if (!e.shiftKey && index === focusable.length - 1) { e.preventDefault(); focusable[0].focus(); }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    nextButtonRef.current?.focus();
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose, handleNext, handlePrev]);

  return (
    <div className="fixed inset-0 z-[300] bg-white flex items-center justify-center font-dm-sans" role="dialog" aria-modal="true">
      {/* Bouton Fermer désolidarisé pour l'alignement */}
      <button
        ref={closeButtonRef}
        onClick={onClose}
        className="absolute top-10 right-10 text-[#901C1C] text-7xl font-light focus:ring-4 focus:ring-black outline-none rounded-md hover:scale-110 transition-transform z-50"
        aria-label="Fermer la vue"
      >
        ×
      </button>

      <div className="relative w-full max-w-[1440px] h-full flex items-center justify-between px-4 md:px-10">
        <button
          ref={prevButtonRef}
          onClick={handlePrev}
          className="flex items-center justify-center w-20 h-20 text-[#901C1C] text-7xl font-bold focus:outline-none focus:ring-4 focus:ring-black rounded-md hover:scale-110 transition-transform"
          aria-label="Média précédent"
        >
          ‹
        </button>

        <div className="flex-1 flex flex-col items-center justify-center h-[85vh] px-4">
          <div className="relative w-full h-full flex flex-col items-start">
            <div className="relative w-full h-[90%]">
            {currentMedia?.image && currentMedia.image !== 'no' ? (
              <Image src={mediaPath} alt={currentMedia.title} fill className="object-contain" priority unoptimized />
            ) : (
              <video 
                src={`/${currentMedia?.video}`} 
                controls 
                autoPlay 
                className="w-full h-full object-contain outline-none"
                aria-label={currentMedia?.title}
              >
                Votre navigateur ne prend pas en charge la lecture de cette vidéo : {currentMedia?.title}
              </video>
            )}
            </div>
            <h2 className="text-[#901C1C] text-[24px] mt-4 font-normal truncate w-full">{currentMedia?.title}</h2>
          </div>
        </div>

        <button
          ref={nextButtonRef}
          onClick={handleNext}
          className="flex items-center justify-center w-20 h-20 text-[#901C1C] text-7xl font-bold focus:outline-none focus:ring-4 focus:ring-black rounded-md hover:scale-110 transition-transform"
          aria-label="Média suivant"
        >
          ›
        </button>
      </div>
    </div>
  );
}