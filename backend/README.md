# Secure AI Lab Backend Proxy

GitHub Pages serves **static files only**, so API keys must **never** be placed in frontend JavaScript.

## Deploy on Render / Railway (Free Tier)
1. Create a new Python Web Service pointing to `backend/`.
2. Install command: `pip install fastapi uvicorn httpx pydantic`
3. Start command: `uvicorn ai-proxy:app --host 0.0.0.0 --port $PORT`
4. Set Environment Variables (from `.env.example`):
   - `OPENROUTER_API_KEY`
   - `AI_MODEL` (default: `openai/gpt-4o-mini`)
   - `ALLOWED_ORIGIN` (`https://yogesh000v.github.io`)
5. Copy your deployed URL (e.g. `https://yogesh-ai.onrender.com/api/chat`) and add one line before `portfolio-plus.js` in `index.html`:
   ```html
   <script>window.PORTFOLIO_AI_ENDPOINT = "https://your-service.onrender.com/api/chat";</script>
   ```
Until that endpoint is configured, the AI Lab runs cleanly in **Local Knowledge Mode** using verified portfolio facts with zero exposed keys.
