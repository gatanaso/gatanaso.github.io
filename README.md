# gatanaso.github.io

Personal website for **Goran Atanasovski**, Senior Software Engineer based in Helsinki, Finland.

**Live site:** [gatanaso.github.io](https://gatanaso.github.io)

## Stack

- **Framework:** React 19, TypeScript, Vite
- **Styling:** Custom CSS design system (dark & light themes)
- **Motion & Icons:** Framer Motion, Lucide React
- **Testing:** Vitest
- **Deployment:** GitHub Pages via GitHub Actions

## Features

- **Data-driven content:** All experience, focus areas, skills, and links live in `src/data/profile.ts`.
- **Command palette:** OS-aware `⌘K` / `Ctrl K` palette with full keyboard navigation, focus trapping, and theme switching.
- **Interactive timeline & skills:** Filterable career history and tabbed technical overview.
- **Tic-Tac-Toe Easter egg:** Accessible modal game (available via the command palette or footer) featuring a pure TypeScript Minimax engine (`src/game/ticTacToe.ts`) with Unbeatable and Casual modes, verified by an exhaustive Vitest suite.

## Development

```bash
npm install
npm run dev      # Start local dev server
npm test         # Run unit tests (Vitest)
npm run build    # Type-check and build for production
npm run preview  # Preview production build locally