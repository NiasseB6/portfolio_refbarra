# Project memory

## Product intent & audience

- Personal portfolio site, built incrementally in numbered steps (currently step 4).
- French-language project (`lang="fr"`).

## Brand personality & voice

- Pedagogical, beginner-friendly explanations preferred by the user.
- Communication in French.

## Visual design & UX direction

- **Fonts**: IBM Plex Sans for headings (`--font-titres`), Inter for body text (`--font-texte`), loaded via `next/font`.
- **Tailwind CSS 4** with `@theme` directive in `globals.css`; design tokens (`--font-titres`, `--font-texte`) declared at `:root` level inside `@theme`, reading from `next/font` variables (`--font-ibm-plex-sans`, `--font-inter`).
- `font-texte` utility class applied to `<body>` for default body font.
- `antialiased` on `<body>`.
- Design rules maintained in `REGLES_DESIGN.md` and `REGLES_PROJET.md` (project-local docs).
- ThemeProvider with `defaultTheme` and `suppressHydrationWarning` on `<html>` — dark/light theme support.

## Decisions, constraints & rationale

- **Font variable placement**: `next/font` variable classes (`ibmPlexSans.variable`, `inter.variable`) must be on `<html>`, not `<body>`, because `globals.css` `@theme` reads them at `:root` scope. CSS variables only cascade downward to children, never up to parents — placing them on `<body>` made them invisible to `:root` where `--font-titres`/`--font-texte` are assembled.
- **Strict change scope**: user explicitly forbids modifying files beyond the targeted one, changing fonts/weights, touching ThemeProvider or defaultTheme, or creating pages.
- `globals.css` is confirmed conformant to design rules; font-loading bug was the only issue.

## Open questions & assumptions

- Content of `REGLES_DESIGN.md` and `REGLES_PROJET.md` not yet seen in context — design/system rules inferred only from `globals.css` and `layout.tsx` snippets.
- Full theme configuration (themes available, toggle UI) not yet documented.
- Portfolio content structure and pages not yet established.