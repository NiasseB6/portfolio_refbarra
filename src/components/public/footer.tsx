import { Github, Linkedin } from "lucide-react";
import { Container } from "@/components/public/container";
import { liensNavigation, nomDuSite } from "@/lib/contenu-temporaire";

export function Footer() {
  return (
    <footer className="bg-principal text-fond-clair">
      <Container className="flex flex-col gap-8 py-12">
        <p className="font-titres text-titre3">{nomDuSite}</p>

        <nav aria-label="Navigation du pied de page">
          <ul className="flex flex-wrap gap-6">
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

        <ul className="flex gap-6">
          <li>
            <a href="#" aria-label="Profil LinkedIn (lien à compléter)">
              <Linkedin aria-hidden="true" />
            </a>
          </li>
          <li>
            <a href="#" aria-label="Profil GitHub (lien à compléter)">
              <Github aria-hidden="true" />
            </a>
          </li>
        </ul>

        <p className="text-petit">
          © {new Date().getFullYear()} {nomDuSite}
        </p>
      </Container>
    </footer>
  );
}
