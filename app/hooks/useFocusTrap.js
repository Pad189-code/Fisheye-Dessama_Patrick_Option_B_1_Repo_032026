'use client';

import { useEffect, useRef } from 'react';

export default function ContactForm({ photographerName, onClose }) {
  const modalRef = useRef(null);

  // Gestion du Focus Trap et Échap
  useEffect(() => {
    const modalElement = modalRef.current;
    const focusableElements = modalElement.querySelectorAll(
      'button, input, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    const handleKeyDown = (e) => {
      // Fermer avec Échap
      if (e.key === 'Escape') onClose();

      // Logique Focus Trap
      if (e.key === 'Tab') {
        if (e.shiftKey) { // Shift + Tab
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else { // Tab
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    // Focus sur le premier élément à l'ouverture
    firstElement?.focus();

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    console.log("Contact Form Data:", Object.fromEntries(formData));
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-white/60 backdrop-blur-sm flex justify-center" 
      role="dialog" 
      aria-labelledby="contact-title"
    >
      <div 
        ref={modalRef}
        className="relative bg-[#DB8876] w-[669px] h-[900px] mt-[69px] p-[35px] shadow-2xl rounded-md overflow-y-auto"
      >
        <header className="flex justify-between items-start mb-5">
          <h2 id="contact-title" className="text-[64px] font-normal text-black leading-[1.2]">
            Contactez-moi <br /> {photographerName}
          </h2>
          <button 
            onClick={onClose}
            className="text-white text-[50px] font-bold leading-none hover:text-black transition-colors"
            aria-label="Fermer le formulaire"
          >
            &times;
          </button>
        </header>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="firstname" className="text-[32px] text-[#312E2E]">Prénom</label>
            <input 
              type="text" id="firstname" name="firstname" required 
              className="w-full h-[60px] rounded-md border-none text-[24px] px-4 bg-white focus-visible:ring-4 focus-visible:ring-[#901C1C] outline-none"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="lastname" className="text-[32px] text-[#312E2E]">Nom</label>
            <input 
              type="text" id="lastname" name="lastname" required 
              className="w-full h-[60px] rounded-md border-none text-[24px] px-4 bg-white focus-visible:ring-4 focus-visible:ring-[#901C1C] outline-none"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="text-[32px] text-[#312E2E]">Email</label>
            <input 
              type="email" id="email" name="email" required 
              className="w-full h-[60px] rounded-md border-none text-[24px] px-4 bg-white focus-visible:ring-4 focus-visible:ring-[#901C1C] outline-none"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="message" className="text-[32px] text-[#312E2E]">Votre message</label>
            <textarea 
              id="message" name="message" required 
              className="w-full h-[150px] rounded-md border-none text-[24px] p-4 bg-white resize-none focus-visible:ring-4 focus-visible:ring-[#901C1C] outline-none"
            ></textarea>
          </div>
          <button 
            type="submit" 
            className="mt-4 bg-[#901C1C] text-white text-[18px] font-bold py-4 px-12 rounded-md hover:bg-[#D3573C] hover:text-black transition-colors w-fit"
          >
            Envoyer
          </button>
        </form>
      </div>
    </div>
  );
}