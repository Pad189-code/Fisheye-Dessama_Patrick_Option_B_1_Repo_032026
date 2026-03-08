import { DM_Sans } from "next/font/google";
import "./globals.css";

// Configuration de la police DM Sans
const dmSans = DM_Sans({
  subsets: ["latin"],
  display: 'swap',
  variable: "--font-dm-sans", // On définit la variable
});

export const metadata = {
  title: "Fisheye - Photographes professionnels",
  description: "Plateforme de mise en relation avec des photographes locaux.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={dmSans.variable}>
      <body className="font-sans antialiased text-black bg-white">
        {/* Skip Link : Accessible et stylé aux couleurs Fisheye */}
        <a 
          href="#main-content" 
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-1/2 focus:-translate-x-1/2 focus:z-[500] focus:bg-[#DB8876] focus:text-black focus:px-6 focus:py-3 focus:rounded-md focus:font-bold focus:outline-none focus:ring-4 focus:ring-[#901C1C] transition-all"
        >
          Passer au contenu principal
        </a>

        {children}
      </body>
    </html>
  );
}