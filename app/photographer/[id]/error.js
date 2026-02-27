'use client';

export default function Error({ error, reset }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-10">
      <h2 className="text-[#901C1C] text-[36px] mb-4">Une erreur est survenue lors de la récupération des données.</h2>
      <button
        onClick={() => reset()}
        className="bg-[#901C1C] text-white px-6 py-3 rounded-md hover:bg-[#DB8876] transition-colors"
      >
        Réessayer
      </button>
    </div>
  );
}