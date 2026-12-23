"""
Secure FastAPI proxy for Yogesh Kumar's Portfolio AI Lab.
Deploy on Render / Railway / Fly.io (NEVER expose API keys on GitHub Pages).

Run locally:
    pip install fastapi uvicorn httpx python-dotenv
    uvicorn ai-proxy:app --reload --port 8000
"""

import os
from typing import List, Dict
import httpx
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY", "")
MODEL_NAME = os.getenv("AI_MODEL", "openai/gpt-4o-mini")
ALLOWED_ORIGIN = os.getenv("ALLOWED_ORIGIN", "https://yogesh000v.github.io")

SYSTEM_PROMPT = """You are the official portfolio assistant for Yogesh Kumar.
Answer concisely, accurately, and professionally using ONLY these verified facts:
- Name: Yogesh Kumar (B.Tech CSE, 2023-2027, Gateway Institute of Engineering and Technology, Sonipat, CGPA 6.74/10).
- Location: Charkhi Dadri, Haryana, India. Open to entry-level Full-Stack Developer & Data Analytics roles.
- Skills: HTML5, CSS3, JavaScript (ES6+), React.js, Python, FastAPI (50+ REST APIs), Node.js, Express.js, Java, C#, C++, .NET, OpenRouter AI, Vision Models, PostgreSQL, SQLite, SQL, Power BI, Tableau, MS Excel, Git, GitHub, VS Code, Visual Studio 2022, Render.
- Projects:
  1. AI Smart Agriculture Assistant (50+ FastAPI endpoints, 38-crop disease scan, Open-Meteo weather, 3-zone irrigation, TOTP 2FA, 9 languages; simulated IoT telemetry fallback). Live: https://yogesh000v.github.io/Ai-smart-Agriculture-Assistant/
  2. Staff Room — Employee Management System (4-module HR portal, CRUD, EmailJS OTP, 3-role RBAC, search/filter, CSV export). Live: https://yogesh000v.github.io/staffroom000v/
  3. StayHub — Property rental platform architecture (HTML, CSS, JS, Node.js, SQL; links coming soon).
- Simulation: Deloitte Australia Data Analytics Job Simulation on Forage (Dec 2026).
- Certificates: Deloitte Forage (Dec 2026), Simplilearn Full Stack Java (Aug 2026), Chegg Certified Expert CS (Nov 2025), LinkedIn Learning Computers & Devices (Nov 2024).
- Contact: yogesh000v@gmail.com | GitHub: github.com/yogesh000v | LinkedIn: linkedin.com/in/yogesh000v
Never invent experience, metrics, projects, or phone numbers."""

app = FastAPI(title="Yogesh Portfolio AI Proxy")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[ALLOWED_ORIGIN, "http://localhost:5500", "http://127.0.0.1:5500"],
    allow_methods=["POST", "GET"],
    allow_headers=["Content-Type"],
)


class ChatRequest(BaseModel):
    message: str
    history: List[Dict[str, str]] = []


@app.get("/health")
async def health():
    return {"status": "ok"}


@app.post("/api/chat")
async def chat(req: ChatRequest):
    if not OPENROUTER_API_KEY:
        raise HTTPException(status_code=503, detail="OPENROUTER_API_KEY not configured")
    msg = req.message.strip()
    if not msg or len(msg) > 800:
        raise HTTPException(status_code=400, detail="Message must be 1-800 characters")

    messages = [{"role": "system", "content": SYSTEM_PROMPT}]
    for item in req.history[-6:]:
        role = item.get("role")
        content = str(item.get("content", ""))[:600]
        if role in ("user", "assistant") and content:
            messages.append({"role": role, "content": content})
    messages.append({"role": "user", "content": msg})

    async with httpx.AsyncClient(timeout=20.0) as client:
        r = await client.post(
            "https://openrouter.ai/api/v1/chat/completions",
            headers={
                "Authorization": f"Bearer {OPENROUTER_API_KEY}",
                "Content-Type": "application/json",
            },
            json={"model": MODEL_NAME, "messages": messages, "max_tokens": 300},
        )
    if r.status_code != 200:
        raise HTTPException(status_code=502, detail="Upstream AI request failed")
    data = r.json()
    reply = data["choices"][0]["message"]["content"].strip()
    return {"reply": reply}
