'use client';

import { useEffect, useRef, useState } from 'react';

export default function ContactForm({ photographerName, onClose }) {
  const modalRef = useRef(null);
  const [isSent, setIsSent] = useState(false);

  useEffect(() => {
    // Bloquer le scroll du body
    document.body.style.overflow = 'hidden';
    const root = modalRef.current;
    if (!root) return;

    // Sélection des éléments focusables
    const focusableElements = root.querySelectorAll('button, input, textarea');
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    const handleTabTrap = (e) => {
      if (e.key !== 'Tab') return;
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
    };

    const handleEsc = (e) => { if (e.key === 'Escape') onClose(); };

    window.addEventListener('keydown', handleTabTrap);
    window.addEventListener('keydown', handleEsc);
    
    // Focus initial sur le premier champ
    firstElement?.focus();

    return () => {
      window.removeEventListener('keydown', handleTabTrap);
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    // Logs demandés par le projet
    console.log("--- Formulaire de Contact ---");
    console.log("Prénom :", formData.get('firstname'));
    console.log("Nom :", formData.get('lastname'));
    console.log("Email :", formData.get('email'));
    console.log("Message :", formData.get('message'));
    console.log("-----------------------------");

    setIsSent(true);

    // Fermeture automatique
    setTimeout(() => {
      onClose();
    }, 2500);
  };

  return (
    <div 
      className="fixed inset-0 z-[200] bg-white/60 backdrop-blur-sm flex justify-center items-start overflow-hidden font-dm-sans" 
      role="dialog" 
      aria-modal="true"
      aria-labelledby="contact-title"
    >
      <div 
        ref={modalRef}
        className="relative bg-[#DB8876] w-full max-w-[669px] h-fit max-h-[95vh] mt-[69px] p-[35px] shadow-2xl rounded-md overflow-y-auto transition-all"
      >
        <header className="flex justify-between items-start mb-5">
          <h2 id="contact-title" className="text-[40px] md:text-[64px] font-normal text-black leading-[1.1]">
            Contactez-moi <br /> {photographerName}
          </h2>
          <button 
            type="button"
            onClick={onClose}
            className="text-white text-[50px] font-bold leading-none hover:text-black focus-visible:ring-4 focus-visible:ring-[#901C1C] outline-none rounded-md transition-all"
            aria-label="Fermer le formulaire"
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </header>

        {!isSent ? (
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
              className="mt-4 bg-[#901C1C] text-white text-[18px] font-bold py-4 px-12 rounded-md hover:bg-[#D3573C] hover:text-black focus-visible:ring-4 focus-visible:ring-black outline-none transition-colors w-fit"
            >
              Envoyer
            </button>
          </form>
        ) : (
          <div 
            className="flex flex-col items-center justify-center py-20 animate-in fade-in zoom-in duration-300"
            role="status"
            aria-live="polite"
          >
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mb-6">
              <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-[36px] font-bold text-center text-black">Message envoyé !</p>
            <p className="text-[24px] text-center text-[#312E2E] mt-2">Merci, {photographerName} vous répondra bientôt.</p>
          </div>
        )}
      </div>
    </div>
  );
}