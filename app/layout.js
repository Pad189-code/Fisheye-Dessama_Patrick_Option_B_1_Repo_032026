import { DM_Sans } from "next/font/google";
import "./globals.css";

// Configuration de la police DM Sans
const dmSans = DM_Sans({
  subsets: ["latin"],
  display: 'swap',
  variable: "--font-dm-sans", // On définit la variable CSS
});

export const metadata = {
  title: "Fisheye - Photographes professionnels",
  description: "Plateforme de mise en relation avec des photographes locaux.",
};

export default function RootLayout({ children }) {
  return (
    // L'attribut suppressHydrationWarning est essentiel ici pour ignorer 
    // les attributs injectés par les extensions (ex: LanguageTool, Dark Reader)
    <html lang="fr" className={dmSans.variable} suppressHydrationWarning>
      <body className="font-sans antialiased text-black bg-white">
        
        {/* Skip Link : Accessible et stylé aux couleurs Fisheye */}
        <a 
          href="#main-content" 
          className="sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:top-4 focus-visible:left-1/2 focus-visible:-translate-x-1/2 focus-visible:z-[500] focus-visible:bg-[#DB8876] focus-visible:text-black focus-visible:px-6 focus-visible:py-3 focus-visible:rounded-md focus-visible:font-bold focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#901C1C] transition-all"
        >
          Passer au contenu principal
        </a>

        {/* Le contenu de vos pages s'affichera ici */}
        {children}
        
      </body>
    </html>
  );
}