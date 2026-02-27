export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white" aria-live="polite">
      <div className="flex flex-col items-center gap-4">
        {/* Spinner bordeaux Fisheye */}
        <div className="w-12 h-12 border-4 border-[#901C1C] border-t-transparent rounded-full animate-spin"></div>
        <p className="text-[#901C1C] text-xl font-bold">Chargement du profil...</p>
      </div>
    </div>
  );
}