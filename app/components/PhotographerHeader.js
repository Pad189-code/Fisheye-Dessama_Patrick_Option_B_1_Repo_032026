'use client';

import { useState } from 'react';
import Image from 'next/image';
import ContactForm from './ContactForm';

export default function PhotographerHeader({ photographer }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section 
        className="grid grid-cols-3 items-center bg-[#FAFAFA] p-[50px] rounded-lg mb-14" 
        aria-label="Informations du photographe"
      >
        <div className="flex flex-col gap-4">
          <h1 className="text-[64px] text-[#D3573C] font-normal leading-tight">
            {photographer.name}
          </h1>
          <div>
            <p className="text-[24px] text-[#901C1C] font-normal">
              {photographer.city}, {photographer.country}
            </p>
            <p className="text-[18px] text-[#525252] mt-2">
              {photographer.tagline}
            </p>
          </div>
        </div>

        <div className="flex justify-center">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-[#901C1C] text-white px-6 py-4 rounded-md font-bold text-[18px] hover:bg-[#DB8876] hover:text-black transition-colors focus-visible:ring-4 focus-visible:ring-black outline-none"
            aria-label="Contactez-moi"
          >
            Contactez-moi
          </button>
        </div>
        
        <div className="flex justify-end">
          <div className="h-[200px] w-[200px] overflow-hidden rounded-full shadow-lg">
            <Image 
              src={`/Sample_Photos/Photographers_ID_Photos/${photographer.portrait}`} 
              alt={photographer.name} // MISE À JOUR : Alt contient maintenant le nom
              width={200} 
              height={200} 
              className="object-cover h-full w-full" 
            />
          </div>
        </div>
      </section>

      {isModalOpen && (
        <ContactForm 
          photographerName={photographer.name} 
          onClose={() => setIsModalOpen(false)} 
        />
      )}
    </>
  );
}