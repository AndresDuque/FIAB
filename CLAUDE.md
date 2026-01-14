# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

```bash
npm run dev       # Start development server (Vite)
npm run build     # Production build
npm run lint      # Run ESLint
npm run preview   # Preview production build
```

## Architecture Overview

This is a React + TypeScript single-page application for "FIAB" (Federacion Internacional de Andres y Benjamin), a FIFA tournament bracket web app built with Vite.

### Tech Stack
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite with SWC
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **UI Components**: shadcn/ui (Radix UI primitives)
- **State Management**: React Query (TanStack Query) for async state, React useState for local state
- **Routing**: React Router DOM

### Key Directories
- `src/components/` - Application components
- `src/components/ui/` - shadcn/ui component library (do not modify directly)
- `src/pages/` - Page-level components
- `src/hooks/` - Custom React hooks
- `src/lib/utils.ts` - Utility functions (includes `cn()` for class merging)

### Application Flow
The app uses a tab-based navigation pattern controlled by `Index.tsx`. The main views are:
- **LandingPage** - "Coming Soon" splash page
- **ParticipantsManager** - Add/remove tournament participants (2-16 players)
- **TournamentBracket** - Single-elimination bracket with automatic seeding via Fisher-Yates shuffle
- **Rules** - Tournament rules page (placeholder)

Navigation between Participants and Tournament tabs is currently hidden (via `invisible` class in Navigation.tsx).

### Styling Conventions
- Uses CSS custom properties defined in `src/index.css` for theming (dark gaming theme with FIFA green accents)
- Custom gradients: `bg-gradient-primary`, `bg-gradient-card`, etc.
- Tournament-specific colors: `tournament-gold`, `tournament-silver`, `tournament-bronze`
- Custom animations: `animate-glow-pulse`, `animate-float`, `text-shimmer`
- Use `cn()` from `@/lib/utils` for conditional class merging

### Path Aliases
- `@/` maps to `src/` directory
