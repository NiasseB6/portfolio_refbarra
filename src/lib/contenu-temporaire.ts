// contenu temporaire, à remplacer par la base de données à l'étape 9

export const nomDuSite = "Barra Niasse";

export const liensNavigation = [
  { libelle: "À propos", href: "#a-propos" },
  { libelle: "Compétences", href: "#competences" },
  { libelle: "Projets", href: "#projets" },
  { libelle: "Parcours", href: "#parcours" },
  { libelle: "Contact", href: "#contact" },
];

export const libelleVoirProjet = "Voir le projet";

export interface ProjetTemporaire {
  titre: string;
  description: string;
  etiquettes: string[];
}

export const projetsTemporaires: ProjetTemporaire[] = [
  {
    titre: "Refonte d'un parcours d'inscription",
    description:
      "Simplification d'un formulaire en trois étapes, avec tests utilisateurs à chaque itération.",
    etiquettes: ["Figma", "Recherche utilisateur"],
  },
  {
    titre: "Design system d'une application interne",
    description:
      "Bibliothèque de composants partagée entre trois équipes produit.",
    etiquettes: ["Design system", "Figma", "Documentation"],
  },
  {
    titre: "Refonte de l'accueil d'un site public",
    description:
      "Nouvelle hiérarchie de l'information et accessibilité renforcée.",
    etiquettes: ["Accessibilité", "Maquette"],
  },
];

export const textesTest = {
  titre: "Barra Niasse, Product Designer",
  paragraphe:
    "Cette page sert uniquement à vérifier les styles de base : titres, texte, boutons et cartes. Son contenu proviendra de la base de données à l'étape 9.",
  sectionCompetences: "Compétences",
  sectionProjets: "Projets",
  sectionParcours: "Parcours",
  sectionContact: "Contact",
  boutons: {
    principal: "Bouton principal",
    secondaire: "Bouton secondaire",
    texte: "Lien texte",
    desactive: "Bouton désactivé",
  },
};
