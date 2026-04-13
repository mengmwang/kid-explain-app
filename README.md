# KidExplain

> Explain anything to your child — in words they actually understand.

KidExplain is a local-first web app that uses an LLM to translate any concept into age-appropriate language for children. Supports multiple age groups and languages, runs entirely on your machine via [Ollama](https://ollama.com).

Built with [Claude Code](https://claude.ai/code).

---

## Features

- **Age-aware explanations** — baby talk for 0–2, simple words + analogies for 3–5, and short explanations for 5–8
- **Multilingual** — English, Chinese (Simplified), and Farsi
- **Local & private** — runs on Ollama, no data leaves your machine
- **API mode** — swap in any OpenAI-compatible API (GPT-4o, etc.) *(under development)*
- **Mobile-friendly** — responsive layout works on phones and tablets
- **Network access** — serve to other devices on your local network

---

## Stack

| Layer    | Tech |
|----------|------|
| Frontend | React 18 + Vite + TypeScript + Tailwind CSS |
| Backend  | Python FastAPI |
| LLM      | Ollama (`gemma4:e2b`) or any OpenAI-compatible API |

---

## Prerequisites

- [Python 3.11+](https://www.python.org/)
- [Node.js 18+](https://nodejs.org/)
- [Ollama](https://ollama.com) running locally

---

## Quick Start

### 1. Set up Ollama

```bash
# Install Ollama from https://ollama.com, then:
ollama pull gemma4:e2b
ollama serve          # starts at http://localhost:11434
```

### 2. Start the backend

```bash
cd backend

python -m venv .venv
source .venv/bin/activate     # Windows: .venv\Scripts\activate

pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

API available at `http://localhost:8000` — interactive docs at `/docs`.

### 3. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

App available at `http://localhost:5173`.

### Serve on your local network (e.g. phone/tablet)

```bash
# Backend
uvicorn main:app --reload --host 0.0.0.0 --port 8000

# Frontend
npm run dev -- --host
```

Then open `http://<your-local-ip>:5173` on any device on the same network.

---

## Usage

1. Open `http://localhost:5173`
2. Select the child's **age group** and **language**
3. Type your question — *"Why do people die?"*, *"What is rain?"*
4. Press **Enter** (desktop) or tap **Explain** (mobile)

---

## API Reference

### `POST /api/explain`

**Request**

```json
{
  "question": "Why is the sky blue?",
  "age_group": "3-5",
  "language": "en",
  "mode": "ollama"
}
```

| Field       | Type                          | Description                       |
|-------------|-------------------------------|-----------------------------------|
| `question`  | `string`                      | The concept to explain            |
| `age_group` | `"0-2"` \| `"3-5"` \| `"5-8"` | Target age of the child         |
| `language`  | `"en"` \| `"zh"` \| `"fa"`  | Output language                   |
| `mode`      | `"ollama"` \| `"api"`        | LLM backend (default: `"ollama"`) |

**Response**

```json
{
  "explanation": "The sky is blue because the sun's light bounces around up there...",
  "question": "Why is the sky blue?",
  "age_group": "3-5",
  "language": "en",
  "mode": "ollama"
}
```

### `GET /health`

```bash
curl http://localhost:8000/health
# {"status":"ok"}
```

---

## Using an External API

To use an OpenAI-compatible API instead of Ollama, create `backend/.env`:

```env
API_BASE_URL=https://api.openai.com
API_KEY=sk-your-key-here
API_MODEL=gpt-4o
```

Then switch the mode toggle to **API** in the UI.

---

## Project Structure

```
kid-explain-app/
├── backend/
│   ├── main.py                  # FastAPI app + CORS
│   ├── routes/
│   │   └── explain.py           # POST /api/explain
│   ├── services/
│   │   └── llm_service.py       # Ollama + API generation
│   ├── utils/
│   │   └── prompt_builder.py    # Age/language prompt logic
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── App.tsx               # Main app component
    │   ├── types/index.ts        # Shared TypeScript types
    │   └── components/
    │       ├── AgeSelector.tsx
    │       ├── LanguageSelector.tsx
    │       ├── ModeSelector.tsx
    │       └── ExplanationOutput.tsx
    ├── vite.config.ts
    ├── tailwind.config.js
    └── package.json
```

---

## Example Questions

| Question | Age | Language |
|---|---|---|
| Why do we sleep? | 3–5 | English |
| What is rain? | 0–2 | Chinese |
| Why do people get sick? | 3–5 | Farsi |
| Where does food go when we eat it? | 3–5 | English |
| What is death? | 3–5 | English |
