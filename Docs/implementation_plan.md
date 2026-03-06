# AI Summary and Sentiment/Emoji Translator

Provide a sophisticated web tool where users can paste up to two pages of text and receive:
1. A 4-line summary of the content.
2. The overall sentiment (positive/neutral/negative).
3. The specific highlighted sentences that justify the sentiment, paired with relevant emojis.

## proposed Changes

### Backend (`d:\Projects\Summary\Backend`)
#### [MODIFY] `pyproject.toml`
Add required dependencies: `fastapi`, `uvicorn`, `langchain-openai`, `pydantic`, `python-dotenv`.
#### [NEW] `core/config.py`
Manage environmental variables for Azure OpenAI credentials.

#### [NEW] `services/ai_service.py`
Encapsulate the core intelligence logic. Set up the `AzureChatOpenAI` model using the provided credentials. Build a system prompt and a Pydantic structured output parser to strictly enforce a 4-line summary, enum-based sentiment, and a list of highlight sentences with emojis.
#### [NEW] `api/routes.py`
Implement the `POST /api/analyze` endpoint. This endpoint will accept a `text` payload and strictly return the following JSON structure enforced by Pydantic and Langchain output parsing:
```json
{
  "summary": "Line 1 of the summary.\nLine 2 of the summary.\nLine 3 of the summary.\nLine 4 of the summary.",
  "sentiment": "Positive", 
  "highlights": [
    {
      "sentence": "This is a great sentence that justifies the sentiment.",
      "emoji": "🌟"
    }
  ]
}
```
#### [MODIFY] `main.py`
Wire the FastAPI app, register the routes, and add CORS middleware necessary for the Vite frontend to access the API locally.

---

### Frontend (`d:\Projects\Summary\Frontend`)
*(Note: Using Vite, React, Tailwind v4, and shadcn/ui)*
#### [NEW] `src/services/api.ts`
Axios client to post data to the FastAPI backend.
#### [NEW] `src/components/InputForm.tsx`
A modern pane where users can paste their longform text. Uses `shadcn/ui` `Textarea` and `Button` components, including loading/spinner states, and `lucide-react` for icons.
#### [NEW] `src/components/ResultsDisplay.tsx`
A visually separate pane to beautifully render the results using `shadcn/ui` `Card` and `Badge` components:
- A typography block for the summary.
- A dynamic `Badge` representing Sentiment (e.g., green for positive, amber for neutral).
- A list item display for each highlighted sentence paired with its emoji.
#### [MODIFY] `src/App.tsx`
Orchestrate the application layout and manage variables corresponding to the data fetching lifecycle (idle, loading, success, error).
#### [MODIFY] `src/index.css`
Inject Tailwind tokens and custom micro-animations (e.g., glassmorphism, smooth hover effects) to ensure the solution exceeds typical minimalist aesthetics.

## Verification Plan
### Automated Verification
- Run testing on the `ai_service` ensuring the LLM structure perfectly matches the Pydantic schema mappings.
### Manual Verification
1. Stand up the backend (`uv run uvicorn main:app`) and frontend (`npm run dev`).
2. Supply real-world block text (e.g. an article on technology or a dramatic movie review) into the application.
3. Validate:
   - Precisely 4 lines in the summary.
   - Distinct single-word sentiment is given.
   - At least 1-3 highlight sentences are returned.
   - Both ends compile cleanly without type or console warnings.
