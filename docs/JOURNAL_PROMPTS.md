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


------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


### Entrée n° 1 : Étape 4, initialisation du projet
- **Date** : 29 novembre 2026
- **Outil utilisé** : Bolt
- **Type** : réussite partielle
- **Prompt initial (méthode CREATE)** :
  > Context : étape 4, lire REGLES_DESIGN.md et REGLES_PROJET.md.
  > Role : développeur full-stack senior Next.js, TypeScript, Tailwind, shadcn/ui.
  > Explicit : stack imposée (Next.js App Router + TypeScript strict, Tailwind, shadcn/ui), s'arrêter et me prévenir si Next.js est impossible, configurer les couleurs de la section 2 en variables (mode clair et sombre), charger IBM Plex Sans et Inter avec next/font, Lucide comme seule bibliothèque d'icônes, .gitignore excluant .env.local, .env.example sans valeurs, arborescence de REGLES_PROJET.md. Interdits : aucune page, aucune dépendance hors règles, aucune couleur ni police inventée.
  > Action : initialiser le projet et configurer Tailwind.
  > Tone : pédagogique et simple.
  > Expected output : fichiers créés, résumé, commandes de lancement, comment vérifier les couleurs et les polices.
- **Résultat obtenu** : Next.js 15.5.4, TypeScript, Tailwind 4, next-intl, next-themes, React Hook Form, Zod et Lucide installés, sans dépendance hors règles. Arborescence conforme à REGLES_PROJET.md. `.env*` ignoré par Git. `page.tsx` renvoie `null` (aucune page créée). Les 13 couleurs et les deux polices correspondent à mes règles. Le projet compile (GET / 200).
- **Problème rencontré** : shadcn/ui n'était pas réellement initialisé (entrée 2) et le fichier globals.css contenait 4 erreurs de configuration (entrée 3).
- **Prompt amélioré** : voir entrées 2 et 3.
- **Résultat final** : voir entrées 2 et 3.
- **Comment j'ai vérifié** : relecture de package.json, globals.css, layout.tsx, .gitignore et page.tsx sur des captures d'écran, et contrôle de la compilation dans le terminal de Bolt.
- **Ce que j'ai appris** : un prompt bien cadré (stack, interdits, fichiers de règles) est très bien respecté sur l'essentiel. Avec Tailwind 4, il n'y a plus de fichier tailwind.config : toute la configuration est dans globals.css. Il faut quand même relire le code généré fichier par fichier.

- - **Résultat final** : Bolt a déplacé les deux variables de polices sur la balise <html> et gardé font-texte et antialiased sur <body>, sans rien modifier d'autre (polices, graisses et ThemeProvider intacts). La chaîne de polices est maintenant cohérente avec globals.css. Le rendu visuel sera vérifié à l'étape 5 avec le premier composant.
 
  - Ce que j'ai aussi appris : quand une relecture attentive repère un défaut que le terminal ne montre pas, un prompt court et ciblé (une seule modification, un seul fichier) se corrige du premier coup.

------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

### Entrée n° 2 : Étape 4, shadcn/ui installé à moitié
- **Date** : 29 novembre 2026
- **Outil utilisé** : Bolt
- **Type** : échec analysé
- **Prompt initial (méthode CREATE)** : celui de l'entrée 1, qui demandait shadcn/ui dans la stack.
- **Résultat obtenu** : Bolt a installé les petits utilitaires de shadcn (clsx, tailwind-merge, class-variance-authority, @radix-ui/react-slot), mais aucun fichier components.json n'apparaissait à la racine.
- **Problème rencontré** : sans components.json, je ne peux pas ajouter les composants shadcn (boutons, formulaires, boîtes de dialogue) aux étapes 5 et 12. Une initialisation classique aurait aussi ajouté des gris par défaut hors de ma palette, ce qui violerait ma règle « aucune couleur hors palette ».
- **Prompt amélioré** :
  > Context : étape 4, shadcn/ui non initialisé, palette déjà en place dans globals.css.
  > Role : développeur front-end senior Next.js, Tailwind 4, shadcn/ui.
  > Explicit : initialiser shadcn/ui uniquement, relier ses variables (background, foreground, primary, secondary, destructive, ring, muted-foreground) à ma palette existante sans écrire aucun nouveau code hexadécimal, dériver les bordures avec color-mix. Interdits : aucun composant, aucune page, ne pas toucher à layout.tsx ni page.tsx.
  > Action : initialiser shadcn/ui et le connecter à ma palette.
  > Expected output : fichiers modifiés, tableau de correspondance des variables, comment vérifier qu'aucune couleur n'est hors palette.
- **Résultat final** : Bolt a ajouté dans globals.css des alias shadcn reliés à ma palette. [À COMPLÉTER : components.json présent à la racine, oui ou non.]
- **Comment j'ai vérifié** : recherche de components.json à la racine, recherche du caractère `#` dans globals.css pour repérer les couleurs en dur.
- **Ce que j'ai appris** : « installé » ne veut pas dire « initialisé ». Une bibliothèque de composants apporte ses propres couleurs par défaut : il faut anticiper ce piège dans le prompt pour protéger mes règles de design.

- - **Résultat final** : Bolt a initialisé shadcn/ui : le fichier components.json est bien présent à la racine (vu sur capture d'écran) et globals.css contient des alias reliés à ma palette, sans nouvelle couleur.


-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

### Entrée n° 3 : Étape 4, quatre erreurs dans globals.css
- **Date** : 29 novembre 2026
- **Outil utilisé** : Bolt
- **Type** : échec analysé
- **Prompt initial (méthode CREATE)** : celui de l'entrée 1 (unité de 8 px, couleurs, points de rupture, tailles de titres).
- **Résultat obtenu** : la palette était exacte, mais le fichier contenait 4 défauts.
  1. Un bloc `@theme` imbriqué dans un `@media` (syntaxe non acceptée par Tailwind 4) : les titres pour ordinateur ne passaient pas de façon fiable à 56 px.
  2. `--spacing: 0.5rem` : l'unité de base de tout Tailwind passait à 8 px, ce qui aurait doublé la taille de tous les composants shadcn/ui (un bouton de 36 px serait passé à 72 px).
  3. Texte blanc sur le bouton orange du mode sombre : environ 2,3:1 de contraste, sous mon minimum de 4,5:1. De plus, des `#ffffff` étaient écrits en dur.
  4. Nom `accent` en conflit avec shadcn/ui, où `accent` désigne le fond de survol des menus et non la couleur de marque.
- **Problème rencontré** : l'IA a appliqué ma règle « unité de 8 px » à la lettre, sans voir ses effets sur la bibliothèque de composants. De mon côté, j'avais mal traduit cette règle sur le plan technique.
- **Prompt amélioré** :
  > Context : étape 4, globals.css presque bon avec 4 problèmes à corriger.
  > Role : développeur front-end senior Tailwind 4, shadcn/ui, attentif à l'accessibilité.
  > Explicit : (1) déplacer les tailles de titres pour ordinateur dans `@media (min-width: 1024px) { :root { ... } }` ; (2) remettre `--spacing` à 0.25rem et noter la règle « valeurs paires uniquement » ; (3) remplacer les `#ffffff` par les variables de la palette et rendre `primary-foreground` dépendant du thème ; (4) renommer `--color-accent` en `--color-terracotta` et `--color-accent-sombre` en `--color-orange-sombre`, puis relier `accent` de shadcn au sable. Interdits : aucun nouveau code hexadécimal, aucun autre fichier modifié.
  > Action : appliquer ces 4 corrections dans globals.css.
  > Expected output : fichier complet, une phrase d'explication par correction, comment vérifier avec npm run build.
- **Résultat final** : [À COMPLÉTER après vérification : build réussi oui ou non, nombre de codes hexadécimaux restants dans globals.css.]
- **Comment j'ai vérifié** : relecture du fichier complet, calcul des rapports de contraste, `npm run build`, recherche de `#` dans le fichier.
- **Ce que j'ai appris** : une règle de design doit être traduite en réfléchissant à ses effets techniques (8 px respecté par des valeurs paires plutôt qu'en changeant l'échelle). Chaque couleur de texte doit être vérifiée en contraste dans les deux thèmes. Il faut nommer ses variables en anticipant les noms réservés de la bibliothèque utilisée.

- 
- - **Résultat final** : les 4 corrections ont été appliquées correctement. Contrôles faits : exactement 13 codes hexadécimaux dans globals.css (aucun #ffffff en dur), --spacing à 0.25rem avec la règle des valeurs paires en commentaire, tailles de titres dans un @media avec :root, primary-foreground dépendant du thème (texte sombre sur orange en mode sombre, environ 8:1), variables renommées terracotta et orange-sombre, accent de shadcn relié au sable. La compilation dans Bolt réussit. [À COMPLÉTER : résultat de npm run build.]
 
- Entrée n° 3, ligne « Résultat final » (remplace la version précédente) :
- **Résultat final** : les 4 corrections ont été appliquées correctement. Contrôles faits : exactement 13 codes hexadécimaux dans globals.css (aucun #ffffff en dur), --spacing à 0.25rem avec la règle des valeurs paires en commentaire, tailles de titres dans un @media avec :root, primary-foreground dépendant du thème (texte sombre sur orange en mode sombre, environ 8:1), variables renommées terracotta et orange-sombre, accent de shadcn relié au sable. Le build de production réussit (npm run build : « Compiled successfully in 37.1s »).
  - 
 ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
 
  - ### Entrée n° 4 : Étape 4, polices posées trop bas dans la page
- **Date** : 29 novembre 2026
- **Outil utilisé** : Bolt
- **Type** : échec analysé
- **Prompt initial (méthode CREATE)** : celui de l'entrée 1, qui demandait de charger IBM Plex Sans et Inter avec next/font et de relier les polices à Tailwind.
- **Résultat obtenu** : les polices sont bien chargées dans layout.tsx et déclarées dans globals.css (--font-titres, --font-texte), et rien ne signale d'erreur à la compilation.
- **Problème rencontré** : les variables next/font sont posées sur <body>, alors que globals.css les lit au niveau :root, plus haut. À ce niveau elles n'existent pas, donc les polices risquent de ne pas s'appliquer, sans aucun message d'erreur. Je ne l'ai remarqué qu'en relisant le fichier complet : il n'y a pas encore de page pour le voir à l'écran.
- **Prompt amélioré** :
  > Context : étape 4, globals.css conforme, problème de chargement des polices.
  > Role : développeur front-end senior Next.js (next/font) et Tailwind 4.
  > Explicit : déplacer les classes ibmPlexSans.variable et inter.variable de <body> vers <html> dans layout.tsx, garder font-texte et antialiased sur <body>. Interdits : aucun autre fichier, ni polices ni graisses modifiées, ne pas toucher à ThemeProvider.
  > Action : déplacer les variables de polices de <body> vers <html>.
  > Expected output : layout.tsx complet, explication de la portée des variables CSS, comment vérifier.
- **Résultat final** : [À COMPLÉTER après le test : police vérifiée dans l'inspecteur du navigateur ou à l'étape 5.]
- **Comment j'ai vérifié** : relecture du lien entre layout.tsx et globals.css, inspection de la propriété font-family calculée sur <body>.
- **Ce que j'ai appris** : une variable CSS n'existe que sur l'élément où elle est posée et sur ses descendants : un code qui compile ne prouve pas que le résultat visuel est bon. Il faut tester le rendu dès qu'une page existe, et ne pas me fier au seul message « Compiled ».

- Entrée n° 4, ligne « Résultat final » (remplace la version précédente) :
- **Résultat final** : Bolt a déplacé les deux variables de polices sur la balise <html> et gardé font-texte et antialiased sur <body>, sans rien modifier d'autre (polices, graisses et ThemeProvider intacts). Le build de production passe. Le rendu visuel des polices sera vérifié à l'étape 5 avec le premier composant.

----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

### Entrée n° 5 : Étape 5a, ajustements de fondation
- **Date** : 30 novembre 2026
- **Outil utilisé** : Bolt
- **Type** : réussite
- **Prompt initial (méthode CREATE)** :
  > Context : étape 5a, ajuster la fondation avant de créer les composants, lire REGLES_DESIGN.md et REGLES_PROJET.md.
  > Role : développeur front-end senior Tailwind 4, shadcn/ui et accessibilité.
  > Explicit : modifier uniquement layout.tsx et globals.css. (1) defaultTheme "light" et retirer enableSystem ; (2) bordures et champs à 70 % pour un contraste d'environ 3:1 ; (3) remplacer le "black" en dur par une variable de la palette ; (4) appliquer police, graisse, taille et hauteur de ligne aux balises h1, h2 et h3 dans @layer base ; (5) style :focus-visible et règle prefers-reduced-motion. Interdits : aucun nouveau code hexadécimal, aucun composant, aucune page, aucun autre fichier.
  > Action : appliquer ces 5 ajustements.
  > Tone : pédagogique et simple.
  > Expected output : les deux fichiers complets, une phrase par ajustement, vérification par npm run build.
- **Résultat obtenu** : les 5 ajustements ont été appliqués sans écart au prompt. Toujours 13 codes hexadécimaux, plus aucun "black", thème clair par défaut, titres liés à la police IBM Plex Sans, focus visible et réduction des animations en place.
- **Problème rencontré** : aucun sur ce prompt. Une limite repérée à la relecture : la règle prefers-reduced-motion en CSS n'arrête pas les animations de Framer Motion, qui sont gérées en JavaScript.
- **Prompt amélioré** : sans objet. La limite sur Framer Motion sera traitée dans le prompt de l'étape 6.
- **Résultat final** : fondation validée. Compilation réussie dans Bolt. [À COMPLÉTER : résultat de npm run build.]
- **Comment j'ai vérifié** : relecture complète de globals.css, capture de layout.tsx, recherche de `#` et de `black`, calcul approximatif du contraste des bordures.
- **Ce que j'ai appris** : un prompt qui liste précisément les modifications, les fichiers concernés et les interdits est appliqué sans dérive. Avant de construire des composants, il vaut mieux relire ses propres règles de design et les convertir en règles techniques (contrastes, focus, titres). Une règle CSS ne couvre pas tout : les animations JavaScript demandent un réglage séparé.

- ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

### Entrée n° 6 : Étape 5b, génération interrompue (tokens épuisés)
- **Date** : 30 novembre 2026
- **Outil utilisé** : Bolt
- **Type** : échec analysé
- **Prompt initial (méthode CREATE)** :
  > Context : étape 5b, composants de base, fondation validée.
  > Role : développeur front-end senior Next.js, Tailwind 4, shadcn/ui, accessibilité.
  > Explicit : 7 livrables dans un seul prompt (Container, Section, bouton à 3 variantes, carte de projet, navigation avec menu mobile, pied de page, mise en page et page de test temporaire), avec les contraintes de design et les interdits.
  > Action : créer ces composants et la page de test.
  > Tone : pédagogique et simple, comme à un débutant.
  > Expected output : liste des fichiers, dépendances, résumé de chaque composant, comment tester.
- **Résultat obtenu** : l'exécution s'est interrompue avant la fin car mes tokens Bolt étaient épuisés.
- **Problème rencontré** : le prompt était trop gros. Il regroupait 7 composants et demandait une explication pédagogique détaillée, ce qui contredit ma propre règle « un prompt, une tâche ». Le risque d'un code incohérent après une génération coupée est réel.
- **Prompt amélioré** : découpage en 4 prompts plus petits (1. Container, Section et bouton ; 2. carte de projet ; 3. navigation ; 4. pied de page, mise en page et page de test), et remplacement de la ligne « Tone » par « réponds en 5 lignes maximum, sans réexpliquer le code ».
- **Résultat final** : [À COMPLÉTER après la reprise.]
- **Comment j'ai vérifié** : [À COMPLÉTER : état des fichiers après interruption, résultat de npm run build, retour au dernier commit si besoin.]
- **Ce que j'ai appris** : les tokens sont une ressource limitée qu'il faut planifier. Un prompt plus petit est aussi plus facile à vérifier et à corriger. Il faut commiter avant chaque prompt important pour pouvoir revenir en arrière si une génération est interrompue. Il faut aussi limiter la longueur de la réponse demandée à l'IA.
