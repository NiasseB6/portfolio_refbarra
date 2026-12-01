# Project memory

## Product intent & audience

- Personal portfolio site, built incrementally in numbered steps (currently step 6 — animations).
- French-language project (`lang="fr"`).

## Brand personality & voice

- Pedagogical, beginner-friendly explanations preferred by the user.
- Communication in French.

## Visual design & UX direction

- **Fonts**: IBM Plex Sans for headings (`--font-titres`), Inter for body text (`--font-texte`), loaded via `next/font`.
- **Tailwind CSS 4** with `@theme` directive in `globals.css`; design tokens declared at `:root` inside `@theme`, reading from `next/font` variables (`--font-ibm-plex-sans`, `--font-inter`).
- `font-texte` utility on `<body>`, `antialiased` on `<body>`.
- ThemeProvider with `defaultTheme` and `suppressHydrationWarning` on `<html>` — dark/light theme support.
- **Animations (Framer Motion — only authorized animation library)**:
  - Titles (h1/h2/h3): fade-in with slight upward movement, 600ms max, played once.
  - Scroll reveal: paragraphs, buttons, and project cards fade in on scroll; cards stagger with 0.1s cascade delay.
  - Cursor follower: small orange-outline circle, follows mouse with deliberate lag; desktop/mouse/trackpad only, never on touch screens, never if "reduce motion" is active.
- Design rules maintained in `REGLES_DESIGN.md` and `REGLES_PROJET.md` (project-local docs).
- Components are organized into public vs. non-public component directories.

## Decisions, constraints & rationale

- **Font variable placement**: `next/font` variable classes (`ibmPlexSans.variable`, `inter.variable`) must be on `<html>`, not `<body>`, because `globals.css` `@theme` reads them at `:root` scope.
- **Framer Motion**: explicitly the only animation library authorized by project rules.
- **Accessibility mandatory**: all animation components must respect OS "reduce motion" setting — when active, content shows immediately with no animation, cursor follower disabled.
- **Strict change scope**: user forbids modifying files beyond the targeted scope, changing fonts/weights, touching ThemeProvider or defaultTheme, or creating pages.
- `globals.css` confirmed conformant to design rules.

## Open questions & assumptions

- Content of `REGLES_DESIGN.md` and `REGLES_PROJET.md` not yet fully seen in context — rules inferred from code snippets and assistant responses.
- Full theme configuration (themes available, toggle UI) not yet documented.
- Portfolio content structure and full page list not yet established.
- Step numbering implies a predefined plan (steps 1–N) but the full plan has not been seen in context.