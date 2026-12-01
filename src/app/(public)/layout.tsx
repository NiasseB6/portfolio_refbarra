import type { ReactNode } from "react";
import { Navbar } from "@/components/public/navbar";
import { Footer } from "@/components/public/footer";
import { CurseurSuiveur } from "@/components/public/curseur-suiveur";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {/* Lien d'évitement : premier élément atteint avec la touche Tab */}
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-fond focus:px-4 focus:py-2"
      >
        Aller au contenu
      </a>
      <Navbar />
      <main id="contenu" className="pt-16">
        {children}
      </main>
      <Footer />
      <CurseurSuiveur />
    </>
  );
}
