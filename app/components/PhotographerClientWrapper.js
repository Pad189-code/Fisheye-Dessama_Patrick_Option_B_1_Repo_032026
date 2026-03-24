'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import PhotographerHeader from './PhotographerHeader';
import MediaGallery from './MediaGallery';

export default function PhotographerClientWrapper({ photographer }) {
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleTabTrap = (e) => {
      if (e.key !== 'Tab') return;
      if (!wrapperRef.current) return;

      const focusableElements = Array.from(wrapperRef.current.querySelectorAll(
        'a, button, select, input, textarea, [tabindex="0"]'
      )).filter(el => el.tabIndex !== -1);
      
      if (focusableElements.length === 0) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    };

    window.addEventListener('keydown', handleTabTrap);
    return () => window.removeEventListener('keydown', handleTabTrap);
  }, []);

  return (
    <div ref={wrapperRef} className="min-h-screen bg-white flex justify-center font-dm-sans">
      <div className="w-full max-w-[1440px] px-[100px]">
        <header className="py-10">
          <Link 
            href="/" 
            aria-label="Fisheye Home page"
            className="focus-visible:ring-4 focus-visible:ring-[#901C1C] outline-none rounded-lg p-1 transition-shadow inline-block"
          >
            <Image src="/logo.png" alt="Fisheye Home page" width={200} height={50} priority />
          </Link>
        </header>

        <main id="main-content" tabIndex="-1" className="outline-none">
          <PhotographerHeader photographer={photographer} />
          {/* MISE À JOUR : On passe l'objet 'photographer' entier pour MediaGallery */}
          <MediaGallery 
            photographer={photographer} 
            photographerPrice={photographer.price} 
            photographerId={photographer.id} 
          />
        </main>
      </div>
    </div>
  );
}