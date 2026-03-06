# Frontend — Emoji Dossier

React + TypeScript + Vite frontend for the Emoji Dossier application.

> 📖 Full documentation, setup, and API reference: see the [root README](../README.md).

## Quick Start

```bash
npm install   # first time only
npm run dev   # starts Vite dev server at http://localhost:5173
```

Requires the backend to be running at **http://localhost:8000**.

## Stack

- **React 19** + **TypeScript**
- **Vite 7** + SWC
- **TailwindCSS v4** + **shadcn/ui** (`Card`, `Badge`, `Button`, `Textarea`)
- **Axios** for API calls
- **Lucide React** for icons

## Structure

```
src/
├── services/api.ts           # Axios client + shared TypeScript types
├── components/
│   ├── InputForm.tsx         # Text input pane with char counter & loading state
│   └── ResultsDisplay.tsx    # Summary / Sentiment / Highlights result cards
├── App.tsx                   # Root layout + idle/loading/success/error states
└── index.css                 # Design system, tokens, and animations
```
