import { Section } from "@/components/public/section";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/public/project-card";
import { TitreAnime } from "@/components/public/titre-anime";
import { ApparitionAuDefilement } from "@/components/public/apparition-au-defilement";
import { projetsTemporaires, textesTest } from "@/lib/contenu-temporaire";

// Page de test des composants de base : elle sera remplacée à l'étape suivante.
export default function PageTest() {
  return (
    <>
      <Section id="a-propos">
        <TitreAnime>
          <h1>{textesTest.titre}</h1>
        </TitreAnime>
        <ApparitionAuDefilement>
          <p className="mt-8 max-w-[70ch]">{textesTest.paragraphe}</p>
        </ApparitionAuDefilement>
        <ApparitionAuDefilement delai={0.1}>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button>{textesTest.boutons.principal}</Button>
            <Button variant="secondaire">{textesTest.boutons.secondaire}</Button>
            <Button variant="texte">{textesTest.boutons.texte}</Button>
            <Button disabled>{textesTest.boutons.desactive}</Button>
          </div>
        </ApparitionAuDefilement>
      </Section>

      <Section id="competences">
        <TitreAnime>
          <h2>{textesTest.sectionCompetences}</h2>
        </TitreAnime>
      </Section>

      <Section id="projets">
        <TitreAnime>
          <h2>{textesTest.sectionProjets}</h2>
        </TitreAnime>
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projetsTemporaires.map((projet, index) => (
            <ApparitionAuDefilement key={projet.titre} delai={index * 0.1}>
              <ProjectCard projet={projet} />
            </ApparitionAuDefilement>
          ))}
        </div>
      </Section>

      <Section id="parcours">
        <TitreAnime>
          <h3>{textesTest.sectionParcours}</h3>
        </TitreAnime>
      </Section>

      <Section id="contact">
        <TitreAnime>
          <h2>{textesTest.sectionContact}</h2>
        </TitreAnime>
      </Section>
    </>
  );
}
