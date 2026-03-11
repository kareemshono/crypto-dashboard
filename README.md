# Crypto Dashboard

A real-time cryptocurrency dashboard built with Next.js that streams live market data from Binance.

## Features

- Live cryptocurrency prices using Binance WebSocket API
- Search and sort markets
- Market detail page with live updates
- Favorite markets (stored locally)
- Recently viewed markets
- Responsive UI
- Dark / Light theme support
- Loading skeletons and connection status indicator

## Tech Stack

- Next.js 16 (App Router)
- React
- TypeScript
- TailwindCSS
- shadcn/ui components
- Binance WebSocket API
- next-themes for dark mode

## Architecture

The project follows a modular architecture separating:

- **Hooks** → data fetching and state logic
- **Components** → UI presentation
- **Routes** → page structure
- **Utilities** → shared helpers

```
src
├── app
│   ├── hooks
│   ├── markets
│   └── types
├── components
│   ├── layout
│   ├── sections
│   └── ui
└── lib
```

### Data Flow

Markets are streamed in real time using Binance WebSocket connections.

```
Binance WebSocket
       ↓
useBinanceMarkets Hook
       ↓
MarketsList Component
       ↓
MarketCard
```

For the detail page:

```
Dynamic Route /markets/[symbol]
         ↓
useMarketDetail Hook
         ↓
MarketDetailCard
```

## Local Persistence

Two features use browser local storage:

- **Favorites**
- **Recently Viewed Markets**

These are abstracted using utility functions in:

```
lib/localstorage.ts
```

## Setup

Install dependencies:

```
npm install
```

Run development server:

```
npm run dev
```

Open:

```
http://localhost:3000
```

## Design Decisions

- WebSockets used instead of REST polling for real-time updates
- Hooks used to isolate data logic from UI
- Local storage used instead of a database for persistence
- TailwindCSS used for rapid UI development

