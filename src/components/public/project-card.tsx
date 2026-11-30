import { Button } from "@/components/ui/button";
import type { ProjetTemporaire } from "@/lib/contenu-temporaire";
import { libelleVoirProjet } from "@/lib/contenu-temporaire";

export function ProjectCard({ projet }: { projet: ProjetTemporaire }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-border bg-fond shadow-sm transition-shadow duration-300 hover:shadow-md">
      {/* Emplacement de l'image : bloc de la couleur surface en attendant les vraies images */}
      <div className="aspect-video bg-surface" aria-hidden="true" />
      <div className="flex flex-1 flex-col gap-4 p-6">
        <h3>{projet.titre}</h3>
        <p className="text-petit text-texte-secondaire">{projet.description}</p>
        <ul className="flex flex-wrap gap-2">
          {projet.etiquettes.map((etiquette) => (
            <li
              key={etiquette}
              className="rounded-lg bg-surface px-3 py-1 text-petit"
            >
              {etiquette}
            </li>
          ))}
        </ul>
        <Button variant="texte" className="mt-auto self-start">
          {libelleVoirProjet}
        </Button>
      </div>
    </article>
  );
}
