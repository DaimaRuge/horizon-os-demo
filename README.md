# Horizon OS — Smart RV Space System Demo

A web-based interactive demo for **Horizon OS**, a voice-first, Agent-driven smart RV space operating system designed for the North American towable RV market.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

- **8 Navigation Modules**: Home, Spaces, Scenes, Travel, Music, Video, Vitals, System
- **6 Visual Themes**: Western Road, Lakeside Glow, Mountain Mist, Ocean Breeze, Morning Forest, Sunset Glow
- **RV Butler**: Animated AI agent with multiple states (idle, listening, thinking, executing)
- **Glass-morphism UI**: Frosted glass cards over themed gradient backgrounds
- **Full RV Control Dashboard**: Energy, water, climate, devices, scenes
- **Scene Engine**: One-touch scene execution with animated action reveal
- **System Console**: Professional-grade sub-system monitoring

## Tech Stack

- **Next.js 16** + React 19 + TypeScript
- **Tailwind CSS 4** with CSS variables for theming
- **Geist Sans/Mono** fonts

## Theme Switching

Click the palette button in the top bar. Themes cycle through:
1. Western Road (amber/desert)
2. Lakeside Glow (blue/lake)
3. Mountain Mist (green/forest)
4. Ocean Breeze (teal/ocean)
5. Morning Forest (lime/forest)
6. Sunset Glow (pink/sunset)

## Project Structure

```
src/
├── app/              # Next.js App Router
├── components/       # UI components (Butler, Dashboard, Navigation, etc.)
├── hooks/            # Theme context provider
└── lib/              # Theme definitions
```

## Documentation

- [Horizon OS PRD v2.0](../HorizonOS-PRD-v2.md) — Full product requirements document

## License

Internal use only — Horizon OS Product Team
