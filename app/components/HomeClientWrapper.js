'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function HomeClientWrapper({ photographers }) {
  const homeRef = useRef(null);

  useEffect(() => {
    const handleTabTrap = (e) => {
      if (e.key !== 'Tab') return;

      // On filtre les éléments pour ne garder que ceux qui sont réellement focusables au clavier
      const focusableElements = Array.from(
        homeRef.current.querySelectorAll('a, button, [tabindex="0"]')
      ).filter(el => el.tabIndex !== -1);
      
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (e.shiftKey) { 
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        }
      } else { 
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    };

    window.addEventListener('keydown', handleTabTrap);
    return () => window.removeEventListener('keydown', handleTabTrap);
  }, []);

  return (
    <div ref={homeRef} className="min-h-screen bg-white flex justify-center">
      <div className="w-full max-w-[1440px] px-[100px]">
        
        <header className="flex justify-between items-center py-10" role="banner">
          {/* MISE À JOUR LOGO : 
              - tabIndex="-1" pour ignorer la sélection clavier.
              - Suppression du focus:ring car le logo n'est plus tabuable.
          */}
          <Link 
            href="/" 
            aria-label="Fisheye Home page"
            tabIndex="-1"
            className="outline-none inline-block"
          >
            <Image src="/logo.png" alt="Fisheye Home page" width={200} height={50} priority />
          </Link>
          <h1 className="text-[36px] text-[#901C1C] font-normal">Nos photographes</h1>
        </header>

        <main className="pb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-[95px] gap-y-[50px]">
            {photographers.map((p) => (
              <article key={p.id} className="flex flex-col items-center w-[350px]" aria-label={`Profil de ${p.name}`}>
                <Link 
                  href={`/photographer/${p.id}`} 
                  className="group flex flex-col items-center focus:outline-none focus:ring-4 focus:ring-[#901C1C] rounded-lg px-2 pt-2 pb-0 mb-6 transition-all"
                >
                  <div className="h-[200px] w-[200px] overflow-hidden rounded-full shadow-md mb-4 group-hover:shadow-xl">
                    <Image
                      src={`/Sample_Photos/Photographers_ID_Photos/${p.portrait}`}
                      alt="" 
                      width={200}
                      height={200}
                      className="h-full w-full object-cover group-hover:scale-110 transition-transform"
                    />
                  </div>
                  <h2 className="text-[36px] text-[#D3573C] font-normal leading-tight mb-1">
                    {p.name}
                  </h2>
                </Link>
                
                <div className="text-center">
                  <p className="text-[13px] text-[#901C1C] font-bold">{p.city}, {p.country}</p>
                  <p className="text-[10px] mt-1 italic">{p.tagline}</p>
                  <p className="text-[9px] text-[#757575] mt-1">{p.price}€/jour</p>
                </div>
              </article>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}