# AI To‑Do App (Prototype)

**What this is**
- A minimal full‑stack prototype: React frontend + Express backend.
- User enters casual-language tasks; backend sends the text to OpenAI (chat completions) to parse into structured JSON tasks.

**Contents**
- `backend/` — Express server (`/api/parse`) that calls OpenAI's Chat Completions API.
- `frontend/` — Vite + React prototype UI that sends text to backend and shows parsed tasks.

---
## Quick setup (local)
1. Clone or unzip this folder.
2. Create an OpenAI API key and set it in `backend/.env` as `OPENAI_API_KEY=sk-...`
3. Install and run backend:
   ```bash
   cd backend
   npm install
   npm run dev   # or npm start
   ```
4. Install and run frontend (in a new terminal):
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
5. Open the frontend URL shown by Vite (usually http://localhost:5173) and type casual tasks.

---
## GitHub
Create a new GitHub repo and push:
```bash
git init
git add .
git commit -m "Initial commit - AI ToDo prototype"
git remote add origin https://github.com/<YOUR_USERNAME>/ai-todo-app.git
git branch -M main
git push -u origin main
```

---
## Notes
- The backend expects `OPENAI_API_KEY` in environment. See `backend/.env.example`.
- Endpoint: `POST http://localhost:4000/api/parse` with JSON body `{ "text": "your casual tasks here" }`.
- The server uses `gpt-3.5-turbo` by default. Change model in `backend/server.js` if needed.
