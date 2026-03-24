'use client';

import { useEffect, useCallback, useRef, useState } from 'react';
import Image from 'next/image';

export default function Lightbox({ medias, startIndex, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(startIndex);
  
  const lightboxRef = useRef(null);
  const nextButtonRef = useRef(null);
  const prevButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const videoRef = useRef(null);
  const lastFocusedElement = useRef(null);

  if (!medias || medias.length === 0) {
    console.warn("Lightbox: Aucune donnée média reçue.");
    return null;
  }

  const currentMedia = medias[currentIndex];
  const isVideo = !!(currentMedia?.video && currentMedia.video !== 'no');
  const mediaPath = isVideo ? `/${currentMedia.video}` : `/${currentMedia.image}`;

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % medias.length);
  }, [medias.length]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + medias.length) % medias.length);
  }, [medias.length]);

  useEffect(() => {
    // Sauvegarde l'élément actif pour le restaurer à la fermeture
    lastFocusedElement.current = document.activeElement;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      
      if (e.key === 'Tab') {
        // Liste ordonnée des éléments focusables dans la Lightbox
        const focusableElements = [
          prevButtonRef.current,
          videoRef.current, // null si c'est une image
          nextButtonRef.current,
          closeButtonRef.current
        ].filter(el => el !== null);

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) { // Tab + Shift
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else { // Tab seul
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    
    // WCAG : On donne le focus initial au bouton de fermeture
    closeButtonRef.current?.focus();
    
    // Empêche le scroll du site en arrière-plan
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
      // Restauration du focus sur l'élément qui a ouvert la lightbox
      if (lastFocusedElement.current) {
        lastFocusedElement.current.focus();
      }
    };
  }, [onClose, handleNext, handlePrev]);

  return (
    <div 
      ref={lightboxRef}
      className="fixed inset-0 z-[9999] bg-white flex items-center justify-center font-sans" 
      role="dialog" 
      aria-modal="true"
      aria-labelledby="lightbox-title"
    >
      <div className="relative w-full max-w-7xl h-screen flex items-center justify-between px-4 md:px-12">
        
        {/* Précédent */}
        <button
          ref={prevButtonRef}
          type="button"
          onClick={handlePrev}
          className="text-[#901C1C] text-7xl font-bold hover:scale-110 transition-transform p-4 focus-visible:ring-4 focus-visible:ring-black outline-none rounded-lg"
          aria-label="Image précédente"
        >
          <span aria-hidden="true">‹</span>
        </button>

        {/* Contenu */}
        <div className="flex-1 flex flex-col items-center justify-center h-[90vh]">
          <div className="relative w-full h-full flex flex-col">
            
            <div className="relative w-full flex-1 bg-[#FAFAFA] rounded-lg overflow-hidden flex items-center justify-center shadow-inner">
              
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className="absolute top-4 right-4 text-[#901C1C] text-5xl z-[100] hover:rotate-90 transition-transform duration-200 focus-visible:ring-4 focus-visible:ring-black outline-none rounded-lg"
                aria-label="Fermer la vue rapprochée"
              >
                <span aria-hidden="true">×</span>
              </button>

              {!isVideo ? (
                <div className="relative w-full h-full">
                  <Image 
                    src={mediaPath} 
                    alt={currentMedia.title || ""} 
                    fill
                    className="object-contain p-2"
                    priority 
                    unoptimized 
                  />
                </div>
              ) : (
                <video 
                  ref={videoRef}
                  src={mediaPath} 
                  controls 
                  autoPlay 
                  className="max-w-full max-h-full outline-none focus-visible:ring-4 focus-visible:ring-black"
                  aria-label={currentMedia.title}
                >
                  Votre navigateur ne supporte pas la vidéo.
                </video>
              )}
            </div>

            <h2 
              id="lightbox-title" 
              className="text-[#901C1C] text-2xl mt-4 font-medium w-full"
              aria-live="polite"
            >
              {currentMedia?.title}
            </h2>
          </div>
        </div>

        {/* Suivant */}
        <button
          ref={nextButtonRef}
          type="button"
          onClick={handleNext}
          className="text-[#901C1C] text-7xl font-bold hover:scale-110 transition-transform p-4 focus-visible:ring-4 focus-visible:ring-black outline-none rounded-lg"
          aria-label="Image suivante"
        >
          <span aria-hidden="true">›</span>
        </button>

      </div>
    </div>
  );
}