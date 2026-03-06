# Prompt for Coding Agent

**Context:** We are building an AI Summary and Sentiment/Emoji Translator application. The frontend is built with Vite React, TailwindCSS v4, and shadcn/ui. The backend is built with FastAPI. We have already formulated a detailed implementation plan and task checklist. 

**Instructions:**
1. Please read the `Docs/implementation_plan.md` and `Docs/task.md` files in this repository to fully understand the architecture and requirements of the frontend application.
2. We are starting with the **Frontend implementation**. Your job is to implement all the frontend tasks described in the `Docs/task.md` checklist.
3. The frontend directory is located at `Frontend/`. The base project and shadcn/ui have already been initialized.
4. As per the checklist, use `npx shadcn@latest add ...` to install necessary components like `card`, `textarea`, `button`, and `badge`.
5. Implement the following components in `src/components/`:
   - `InputForm.tsx`: A modern text area input allowing the user to paste their 2-page documents and an "Analyze" button with loading/spinner states.
   - `ResultsDisplay.tsx`: A visually pleasing component using shadcn/ui cards and badges to render the 4-line summary typography block, a colored sentiment badge (Positive/Neutral/Negative), and the highlighted sentences with their associated emojis.
6. The backend provides a `POST /api/analyze` endpoint. You must implement the Axios service client in `src/services/api.ts` to call this endpoint strictly conforming to the JSON response documented in the `implementation_plan.md`.
7. Assemble the components in `App.tsx` handling the loading state, data fetching, and error cases gracefully. Note that we want the design to wow the user, so please adopt a premium, clean layout.

Please begin the frontend UI implementation now.
