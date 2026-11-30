import { Section } from "@/components/public/section";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/public/project-card";
import { projetsTemporaires, textesTest } from "@/lib/contenu-temporaire";

// Page de test des composants de base : elle sera remplacée à l'étape suivante.
export default function PageTest() {
  return (
    <>
      <Section id="a-propos">
        <h1>{textesTest.titre}</h1>
        <p className="mt-8 max-w-[70ch]">{textesTest.paragraphe}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button>{textesTest.boutons.principal}</Button>
          <Button variant="secondaire">{textesTest.boutons.secondaire}</Button>
          <Button variant="texte">{textesTest.boutons.texte}</Button>
          <Button disabled>{textesTest.boutons.desactive}</Button>
        </div>
      </Section>

      <Section id="competences">
        <h2>{textesTest.sectionCompetences}</h2>
      </Section>

      <Section id="projets">
        <h2>{textesTest.sectionProjets}</h2>
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projetsTemporaires.map((projet) => (
            <ProjectCard key={projet.titre} projet={projet} />
          ))}
        </div>
      </Section>

      <Section id="parcours">
        <h3>{textesTest.sectionParcours}</h3>
      </Section>

      <Section id="contact">
        <h2>{textesTest.sectionContact}</h2>
      </Section>
    </>
  );
}
