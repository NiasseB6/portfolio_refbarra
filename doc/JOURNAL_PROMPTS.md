# Journal de prompts : portfolio de Barra Niasse

Je note ici, pour chaque étape importante, le prompt initial, le résultat, le problème rencontré, le prompt amélioré, le résultat final et ma vérification. Livrable : mes 10 meilleurs prompts et 5 échecs analysés.

## Fiche modèle

### Entrée n° __ : [Étape et titre]
- **Date** :
- **Outil utilisé** : Bolt / VS Code
- **Type** : réussite / échec analysé
- **Prompt initial (méthode CREATE)** :
  > 
- **Résultat obtenu** :
- **Problème rencontré** :
- **Prompt amélioré** :
  > 
- **Résultat final** :
- **Comment j'ai vérifié** (test, capture, commit) :
- **Ce que j'ai appris** :

---

## Entrées

---

## Suivi
- [ ] 10 meilleurs prompts
- [ ] 5 échecs analysés
- [ ] Schéma de la base documenté

Un bon prompt à garder est un prompt qui a donné un bon résultat du premier coup grâce à un 
cadrage précis. Un bon échec est un prompt dont tu as compris pourquoi il a mal marché et comment tu l'as corrigé.


# Premier Prompt 

CONTEXT
Je démarre mon portfolio personnel (Product Designer). Je suis à l'étape 4 :
initialisation du projet. Lis d'abord REGLES_DESIGN.md et REGLES_PROJET.md :
ils définissent la stack, les couleurs, les polices et les interdits.

ROLE
Tu es un développeur full-stack senior spécialisé en Next.js, TypeScript,
Tailwind CSS et shadcn/ui.

EXPLICIT
- Stack imposée : Next.js (App Router) + TypeScript strict, Tailwind CSS,
  shadcn/ui. Si tu ne peux pas utiliser Next.js, arrête-toi et dis-le moi
  avant de continuer, ne choisis pas une autre stack toi-même.
- Configure dans Tailwind, sous forme de variables, exactement les couleurs
  de la section 2 de REGLES_DESIGN.md : mode clair ET mode sombre.
- Charge les polices IBM Plex Sans (titres) et Inter (texte) avec next/font.
- Utilise Lucide comme seule bibliothèque d'icônes.
- Ajoute un .gitignore qui exclut .env.local, et un fichier .env.example
  sans valeurs.
- Crée l'arborescence de dossiers décrite dans REGLES_PROJET.md (dossiers
  vides si besoin).
- Interdits : ne crée AUCUNE page ni section pour l'instant, n'installe
  aucune dépendance hors de REGLES_PROJET.md, n'invente aucune couleur
  ni police.

ACTION
Initialise le projet et configure Tailwind (couleurs, polices, espacements
sur base de 8 px, largeur maximale 1200 px, points de rupture 768 / 1024 / 1280).

TONE
Explique de façon pédagogique et simple, comme à un débutant.

EXPECTED OUTPUT
1. La liste des fichiers créés ou modifiés.
2. Un résumé de ce que tu as fait.
3. Les commandes pour lancer le projet en local.
4. Comment vérifier que les couleurs et les polices correspondent à mes règles.


Resultat Obtenu 

J'ai analysé tes deux captures. L'étape 4 est bonne dans l'ensemble, mais pas encore validable : il me manque deux ou trois fichiers pour vérifier les couleurs et les polices.

Ce qui est conforme
Point	Résultat
Next.js	✅ 15.5.4, avec src/app (App Router)
TypeScript	✅ 5.9.3
Tailwind CSS	✅ 4.1.9
Dépendances	✅ Rien d'étranger à REGLES_PROJET.md : next-intl, next-themes, react-hook-form, zod, lucide-react
Arborescence	✅ (public), admin/(dashboard), components/admin et components/public, lib, types, supabase/migrations
Fichiers de base	✅ .env.example et .gitignore présents
Lancement	✅ Compiled / et GET / 200. Les 30 secondes de compilation viennent de l'environnement de Bolt, pas de ton code.
Points à vérifier ou à corriger
Tailwind 4 n'a pas de tailwind.config.ts. Avec cette version, les couleurs et les polices se déclarent dans globals.css. Mon prompt demandait « dans Tailwind », donc c'est normal, mais je dois voir ce fichier pour vérifier les couleurs.
shadcn/ui : les dépendances de base sont là (class-variance-authority, clsx, tailwind-merge, @radix-ui/react-slot), mais je ne vois pas de fichier components.json à la racine. Il est possible que shadcn/ui ne soit pas vraiment initialisé.
Framer Motion est absent. Je pense que c'est acceptable à ce stade, puisqu'il est autorisé dans REGLES_PROJET.md et qu'on en aura besoin à l'étape 6 pour les animations. On l'ajoutera à ce moment-là.
Dossier doc : ta structure prévoit docs. Si c'est bien doc (et non un nom coupé par la capture), renomme-le en docs pour rester cohérent avec REGLES_PROJET.md.
src/app/page.tsx existe, alors que le prompt interdisait de créer des pages. Ce n'est pas grave si c'est un simple espace réservé (Next.js en a besoin pour démarrer), mais je veux voir son contenu.
supabase-js et @supabase/ssr ne sont pas installés : c'est normal, ils arrivent à l'étape 9.


Après le premier prompt 

À corriger

shadcn/ui n'est pas initialisé. Bolt a installé les petits utilitaires que shadcn utilise (clsx, tailwind-merge, class-variance-authority), mais il n'y a pas de components.json. Sans ce fichier, impossible d'ajouter les composants shadcn (boutons, formulaires, boîtes de dialogue) aux étapes 5 et 12. C'est une bonne entrée pour tes échecs analysés : le prompt demandait shadcn/ui, et Bolt a fait l'installation à moitié.
