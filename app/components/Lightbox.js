'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';

export default function Lightbox({ medias = [], startIndex = 0, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(startIndex);
  const modalRef = useRef(null);
  const closeBtnRef = useRef(null);

  const nextMedia = useCallback(() => {
    if (!medias.length) return;
    setCurrentIndex((prev) => (prev + 1) % medias.length);
  }, [medias]);

  const prevMedia = useCallback(() => {
    if (!medias.length) return;
    setCurrentIndex((prev) => (prev - 1 + medias.length) % medias.length);
  }, [medias]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') nextMedia();
      if (e.key === 'ArrowLeft') prevMedia();
      
      // Gestion propre du Tab Trap
      if (e.key === 'Tab') {
        const focusable = modalRef.current?.querySelectorAll('button, video');
        if (focusable) {
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    // Focus sur la croix au démarrage pour l'accessibilité
    closeBtnRef.current?.focus();
    
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, nextMedia, prevMedia]);

  const currentMedia = medias[currentIndex];
  if (!currentMedia) return null;

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center bg-white w-screen h-screen" 
      role="dialog" 
      aria-label="image closeup view"
      aria-modal="true"
    >
      <div ref={modalRef} className="relative w-full max-w-[1440px] h-full flex flex-col items-center justify-center px-[100px]">
        
        <button 
          ref={closeBtnRef}
          onClick={onClose} 
          aria-label="Close dialog"
          className="absolute top-[62px] right-[99px] text-[#901C1C] text-[60px] font-bold outline-none focus:ring-4 focus:ring-[#901C1C] rounded-lg leading-none"
        >
          &times;
        </button>

        <div className="flex items-center w-full justify-between">
          <button 
            onClick={prevMedia} 
            aria-label="Previous image"
            className="text-[#901C1C] text-[60px] font-bold p-4 outline-none focus:ring-4 focus:ring-[#901C1C] rounded-lg"
          >
            ❮
          </button>

          <div className="flex flex-col items-start max-w-[1050px]">
            <div className="w-[1050px] h-[800px] relative">
              {currentMedia.image && currentMedia.image !== 'no' ? (
                <Image src={`/${currentMedia.image}`} alt={currentMedia.title} fill className="object-contain" priority />
              ) : (
                <video src={`/${currentMedia.video}`} className="w-full h-full object-contain" controls autoPlay title={currentMedia.title} />
              )}
            </div>
            <h2 className="text-[24px] text-[#901C1C] mt-4">{currentMedia.title}</h2>
          </div>

          <button 
            onClick={nextMedia} 
            aria-label="Next image"
            className="text-[#901C1C] text-[60px] font-bold p-4 outline-none focus:ring-4 focus:ring-[#901C1C] rounded-lg"
          >
            ❯
          </button>
        </div>
      </div>
    </div>
  );
}