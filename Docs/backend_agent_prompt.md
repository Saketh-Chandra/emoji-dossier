# Prompt for Coding Agent

**Context:** We are building an AI Summary and Sentiment/Emoji Translator application. The frontend is built with Vite React and the backend is built with FastAPI. We have already formulated a detailed implementation plan and task checklist. 

**Instructions:**
1. Please read the `Docs/implementation_plan.md` and `Docs/task.md` files in this repository to fully understand the architecture and requirements of the application.
2. We are starting with the **Backend implementation** first. Your job is to implement all the backend tasks described in the `Docs/task.md` checklist.
3. The backend directory is located at `Backend/`.
4. We are using `uv` for python dependency management. Use `uv add` to install the dependencies required (fastapi, uvicorn, langchain-openai, pydantic, python-dotenv).
5. Please create the necessary FastAPI codebase, including:
   - `core/config.py` for Azure OpenAI environment variables and configuration.
   - `services/ai_service.py` to instantiate the `AzureChatOpenAI` client and use structured outputs via Pydantic to strictly return a 4-line summary, an enum sentiment ("Positive", "Neutral", "Negative"), and highlight sentences matched with emojis.
   - `api/routes.py` with the `POST /api/analyze` endpoint.
   - `main.py` which ties the routers together and includes CORS middleware so the Vite React frontend can hit it perfectly.
6. The exact output schema expected from the POST endpoint is documented in the `implementation_plan.md`. Please strictly ensure the `pydantic` models and LangChain logic adhere to this constraint.
7. Note: We decided *not* to use a PostgreSQL database for this project. Keep the application stateless.

Please initialize the backend code now and implement the described `Backend` components.
