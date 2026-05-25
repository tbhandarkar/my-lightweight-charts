# Lightweight Charts Frontend System

This package is a production-grade frontend reference for a Claude Code and Cursor AI compatible Lightweight Charts derivative. It is intentionally isolated from the root library package so it can be copied into any normal TypeScript, React, Vite, and Tailwind environment.

## What is implemented

- Vite + React + TypeScript application shell
- Tailwind v4 styling with a polished financial dashboard UI
- Deterministic synthetic market data
- Typed chart adapter around `lightweight-charts`
- Plugin host with install/dispose lifecycle
- Watermark plugin using the public pane primitive API
- React lifecycle hook that keeps chart mutations imperative and deterministic
- Next.js-compatible client-only architecture guidance

## Architecture

```text
React UI
  -> useChartSystem()
  -> createChartSystem()
  -> Lightweight Charts ChartApi
  -> Series registry + PluginHost
  -> Canvas 2D renderer
```

## Run locally

```bash
cd frontend-system
npm install
npm run dev
```

## Build

```bash
cd frontend-system
npm run build
```

## Next.js usage

Keep chart creation inside client components only:

```tsx
'use client';

import dynamic from 'next/dynamic';

const ChartConsole = dynamic(() => import('./ChartConsole'), { ssr: false });
```

## Extension seams

- Add new chart plugins in `src/system/plugins.ts`.
- Add renderer/data boundaries in `src/system/chart-adapter.ts`.
- Add UI panels in `src/components/panels`.
- Replace `src/data/sample-market.ts` with a real data provider without changing chart lifecycle code.
