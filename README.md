# 📝 Emoji Dossier (An LLM Text Analyzer)

> Paste up to two pages of text and receive an instant **4-line summary**, an **overall sentiment** verdict, and **emoji-tagged key sentences** — all powered by Azure OpenAI.

---

## ✨ Features

| Feature | Description |
|---|---|
| 📋 **4-Line Summary** | Concise, numbered summary of the pasted document |
| 🧠 **Sentiment Analysis** | Overall tone — Positive 🟢, Neutral 🟡, or Negative 🔴 |
| 💬 **Emoji Highlights** | Key sentences extracted from the text, each paired with a relevant emoji |
| ⚡ **Fast API Backend** | Stateless FastAPI service with structured Pydantic output |
| 🎨 **Neo-Brutalist UI** | Bold typography, split-pane layout, stark borders, high-contrast "Data Dossier" aesthetic |

---

## 🏗️ Architecture

```
Summary/
├── Backend/          # FastAPI + LangChain + Azure OpenAI
│   ├── api/
│   │   └── routes.py         # POST /api/analyze endpoint
│   ├── core/
│   │   └── config.py         # Azure OpenAI env config (pydantic-settings)
│   ├── services/
│   │   └── ai_service.py     # LLM chain, structured output parsing
│   ├── main.py               # App factory, CORS middleware
│   └── pyproject.toml        # uv-managed dependencies
│
└── Frontend/         # Vite + React 19 + TypeScript + TailwindCSS v4 + shadcn/ui
    └── src/
        ├── services/
        │   └── api.ts            # Axios client → POST /api/analyze
        ├── components/
        │   ├── InputForm.tsx     # Textarea + Analyze button + char counter
        │   └── ResultsDisplay.tsx# Summary / Sentiment / Highlights cards
        ├── App.tsx               # State machine + two-pane layout
        └── index.css             # Design system (tokens, animations, glassmorphism)
```

---

## 🚀 Quick Start

### Prerequisites

| Tool | Version |
|---|---|
| Python | ≥ 3.12 |
| [uv](https://docs.astral.sh/uv/) | latest |
| Node.js | ≥ 18 |
| npm | ≥ 9 |

---

### 1 — Clone & Configure

```bash
git clone <repo-url>
cd Summary
```

#### Backend environment

The backend ships with hardcoded fallback credentials for the assignment, so a `.env` file is **optional**. To use your own Azure OpenAI resource, copy the example and fill in your values:

```bash
cd Backend
cp .env.example .env
# then edit .env
```

`.env` fields:

```env
AZURE_OPENAI_API_KEY=<your key>
AZURE_OPENAI_ENDPOINT=https://<your-resource>.cognitiveservices.azure.com/
AZURE_OPENAI_API_VERSION=2024-12-01-preview
AZURE_OPENAI_DEPLOYMENT_NAME=gpt-4o-mini
AZURE_OPENAI_MODEL_NAME=gpt-4o-mini
```

---

### 2 — Start the Backend

```bash
cd Backend
uv run uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

The API will be available at **http://localhost:8000**.  
Interactive docs: **http://localhost:8000/docs**

---

### 3 — Start the Frontend

Open a second terminal:

```bash
cd Frontend
npm install        # first time only
npm run dev
```

The app will be available at **http://localhost:5173**.

---

## 📡 API Reference

### `POST /api/analyze`

Analyzes the submitted text and returns structured results.

**Request body:**

```json
{
  "text": "Your long-form text goes here..."
}
```

**Response:**

```json
{
  "summary": "Line 1 of the summary.\nLine 2 of the summary.\nLine 3 of the summary.\nLine 4 of the summary.",
  "sentiment": "Positive",
  "highlights": [
    {
      "sentence": "A key sentence from the text.",
      "emoji": "🌟"
    }
  ]
}
```

**Sentiment values:** `"Positive"` | `"Neutral"` | `"Negative"`

### `GET /health`

Liveness probe — returns `{"status": "ok"}`.

---

## 🛠️ Tech Stack

### Backend
- **[FastAPI](https://fastapi.tiangolo.com/)** — ASGI web framework
- **[LangChain](https://python.langchain.com/)** + **`langchain-openai`** — LLM orchestration & structured output
- **[Azure OpenAI](https://azure.microsoft.com/en-us/products/ai-services/openai-service)** — GPT-4o-mini inference
- **[Pydantic v2](https://docs.pydantic.dev/)** — runtime schema validation & settings
- **[uv](https://docs.astral.sh/uv/)** — fast Python package & project manager

### Frontend
- **[React 19](https://react.dev/)** + **TypeScript**
- **[Vite 7](https://vite.dev/)** + **SWC** — lightning-fast dev server & bundler
- **[TailwindCSS v4](https://tailwindcss.com/)** — utility-first CSS
- **[shadcn/ui](https://ui.shadcn.com/)** — `Card`, `Badge`, `Button`, `Textarea`
- **[Axios](https://axios-http.com/)** — HTTP client
- **[Lucide React](https://lucide.dev/)** — icons

---

## 📁 Project Structure (detailed)

```
Backend/
├── api/
│   ├── __init__.py
│   └── routes.py           # FastAPI router: POST /api/analyze
├── core/
│   ├── __init__.py
│   └── config.py           # pydantic-settings: Azure OpenAI credentials
├── services/
│   ├── __init__.py
│   └── ai_service.py       # AzureChatOpenAI chain + structured output parser
├── main.py                 # App factory, CORS, router registration
├── pyproject.toml          # Dependencies managed by uv
└── .env.example            # Environment variable template

Frontend/
├── src/
│   ├── services/
│   │   └── api.ts          # Axios client + shared TS types
│   ├── components/
│   │   ├── ui/             # shadcn/ui primitives (auto-generated)
│   │   ├── InputForm.tsx   # Text input pane
│   │   └── ResultsDisplay.tsx  # Results pane (3 cards)
│   ├── lib/
│   │   └── utils.ts        # cn() helper
│   ├── App.tsx             # Root component + state machine
│   ├── index.css           # Design system & animations
│   └── main.tsx            # Entry point
├── components.json         # shadcn/ui config
├── vite.config.ts          # Vite config + path alias (@/)
└── package.json
```

---

## 🎨 UI Overview

The frontend implements a bold, unapologetic **Neo-Brutalist / Editorial Data Dossier** aesthetic. Moving away from generic "AI" minimalism, this aesthetic treats the UI as a highly structured, mechanical reporting tool.

- **Utilitarian Typography** — Uses `Bricolage Grotesque` for loud, heavy headers and `IBM Plex Mono` for rigid data grids, byte-counters, and system tags.
- **Architectural Grid Workspace** — The background resembles drafting paper or a blueprint grid, visible underneath floating transparent panels.
- **Hard Geometry** — No rounded corners (`border-radius: 0`), utilizing massive solid borders (`6px to 8px`), raw overlapping elements, and zero-blur, hard offset drop-shadows.
- **High-Contrast Palette** — Base newsprint/canvas (`#EAE6DF`) overlaid with stark `#111` blacks and blinding accent colors (Safety Orange, Cobalt Blue, High-Vis Yellow).
- **Split-Pane Layout** — The viewport is cleanly divided into a `DATA INGESTION PROTOCOL` (the raw string buffer input) and the `OUTPUT DOSSIER` (the processed results folder).
- **Physical States** — Hover states physically displace elements horizontally/vertically rather than just glowing, simulating mechanical switches and stamped paper.

---

## 🔒 Notes

- The application is **stateless** — no database is used; results are not persisted.
- The 60-second Axios timeout accommodates typical LLM response latency.
- Text is capped at **6,000 characters** (~2 pages) on the frontend before submission.
