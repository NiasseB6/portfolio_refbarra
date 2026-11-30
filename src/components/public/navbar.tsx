"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/public/container";
import { liensNavigation, nomDuSite } from "@/lib/contenu-temporaire";

export function Navbar() {
  const [ouvert, setOuvert] = useState(false);

  // Échap ferme le panneau ; le défilement est bloqué tant qu'il est ouvert
  useEffect(() => {
    if (!ouvert) return;
    const gererTouche = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOuvert(false);
    };
    document.addEventListener("keydown", gererTouche);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", gererTouche);
      document.body.style.overflow = "";
    };
  }, [ouvert]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-fond">
      <Container className="flex h-16 items-center justify-between">
        <a href="/" className="font-titres font-bold">
          {nomDuSite}
        </a>

        <nav aria-label="Navigation principale" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {liensNavigation.map((lien) => (
              <li key={lien.href}>
                <a
                  href={lien.href}
                  className="text-petit underline-offset-4 hover:underline"
                >
                  {lien.libelle}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="flex h-12 w-12 items-center justify-center md:hidden"
          aria-expanded={ouvert}
          aria-controls="menu-mobile"
          aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOuvert(!ouvert)}
        >
          {ouvert ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </Container>

      {ouvert && (
        <div
          id="menu-mobile"
          className="fixed inset-0 top-16 z-40 bg-fond md:hidden"
        >
          <nav aria-label="Navigation mobile" className="h-full">
            <ul className="flex flex-col gap-8 p-8">
              {liensNavigation.map((lien) => (
                <li key={lien.href}>
                  <a
                    href={lien.href}
                    className="font-titres text-titre3 underline-offset-4 hover:underline"
                    onClick={() => setOuvert(false)}
                  >
                    {lien.libelle}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
