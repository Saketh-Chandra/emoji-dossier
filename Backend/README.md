# Backend — Emoji Dossier

FastAPI backend for the Emoji Dossier application.

> 📖 Full documentation, setup, and API reference: see the [root README](../README.md).

## Quick Start

```bash
# Install dependencies (first time)
uv sync

# Run the dev server
uv run uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

API available at **http://localhost:8000** — interactive docs at **http://localhost:8000/docs**.

## Environment Variables

Copy `.env.example` to `.env` and fill in your Azure OpenAI credentials (optional — fallback values are baked in for the assignment):

```bash
cp .env.example .env
```

## Structure

```
Backend/
├── api/routes.py        # POST /api/analyze
├── core/config.py       # Azure OpenAI settings
├── services/ai_service.py  # LangChain chain + structured output
└── main.py              # App factory + CORS
```
