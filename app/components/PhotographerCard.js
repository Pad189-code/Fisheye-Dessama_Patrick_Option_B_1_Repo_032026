import Image from 'next/image';
import Link from 'next/link';

export default function PhotographerCard({ photographer }) {
  const p = photographer;

  return (
    <article className="flex flex-col items-center w-[350px]" aria-label={`Profil de ${p.name}`}>
      <Link 
        href={`/photographer/${p.id}`} 
        /* LA SOLUTION : 
           1. 'p-6' ajoute un gros espace interne TOUT AUTOUR.
           2. Le cadre (ring) s'éloigne donc naturellement de l'image ET du texte.
           3. 'flex flex-col' force le lien à respecter ces espaces.
        */
        className="group flex flex-col items-center focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#901C1C] rounded-lg p-6 transition-all"
      >
        <div className="h-[200px] w-[200px] overflow-hidden rounded-full shadow-lg mb-4">
        <Image
        src={`/Sample_Photos/Photographers_ID_Photos/${p.portrait}`}
        alt={`Portrait de ${p.name}`} 
        width={200}
        height={200}
        className="h-full w-full object-cover group-hover:scale-110 transition-transform"
        />
</div>

        <div className="text-center">
          <h2 className="text-[36px] text-[#D3573C] font-normal leading-none mb-4">
            {p.name}
          </h2>
          <p className="text-[13px] text-[#901C1C] font-bold">{p.city}, {p.country}</p>
          <p className="text-[10px] mt-1 italic">{p.tagline}</p>
          <p className="text-[9px] text-[#757575] mt-1">{p.price}€/jour</p>
        </div>
      </Link>
    </article>
  );
}