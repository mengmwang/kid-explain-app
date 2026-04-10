# KidExplain

Explain anything to toddlers (0–5) in simple, loving language — powered by a local LLM via Ollama.

---

## Features

- Ask any question a parent needs to explain to a small child
- Choose age group: **0–2** (baby talk) or **3–5** (simple words + analogies)
- Choose language: **English**, **Chinese (Simplified)**, or **Farsi**
- Runs locally with **Ollama** (default) or any OpenAI-compatible API

---

## Stack

| Layer    | Tech                        |
|----------|-----------------------------|
| Frontend | React 18 + Vite + TypeScript + Tailwind CSS |
| Backend  | Python FastAPI              |
| LLM      | Ollama (`gemma4:e2b`) / API stub |

---

## Prerequisites

- **Python 3.11+**
- **Node.js 18+** (with npm)
- **Ollama** running locally with `gemma4:e2b` pulled

---

## Quick Start

### 1. Install and run Ollama

```bash
# Install Ollama: https://ollama.com
ollama pull gemma4:e2b
ollama serve        # starts on http://localhost:11434
```

### 2. Backend

```bash
cd backend

# Create a virtual environment
python -m venv .venv
source .venv/bin/activate      # Windows: .venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env if needed (defaults work for Ollama)

# Run the server
uvicorn main:app --reload --port 8000
```

Backend will be available at `http://localhost:8000`.

Interactive API docs: `http://localhost:8000/docs`

### 3. Frontend

```bash
cd frontend

npm install
npm run dev
```

Frontend will be available at `http://localhost:5173`.

---

## Usage

1. Open `http://localhost:5173`
2. Type your question (e.g. *"Why do people die?"*)
3. Select the child's age group
4. Select the output language
5. Click **Explain ✨** (or press `⌘+Enter`)

---

## API Reference

### `POST /api/explain`

**Request body:**

```json
{
  "question": "Why is the sky blue?",
  "age_group": "3-5",
  "language": "en",
  "mode": "ollama"
}
```

| Field       | Type                         | Description                          |
|-------------|------------------------------|--------------------------------------|
| `question`  | `string`                     | The concept to explain               |
| `age_group` | `"0-2"` \| `"3-5"`          | Target age of the child              |
| `language`  | `"en"` \| `"zh"` \| `"fa"` | Output language                      |
| `mode`      | `"ollama"` \| `"api"`       | LLM backend (default: `"ollama"`)    |

**Response:**

```json
{
  "explanation": "The sky is blue because the sun's light bounces around up there...",
  "question": "Why is the sky blue?",
  "age_group": "3-5",
  "language": "en",
  "mode": "ollama"
}
```

---

## Using API Mode

To use an OpenAI-compatible API instead of Ollama, edit `backend/.env`:

```env
API_BASE_URL=https://api.openai.com
API_KEY=sk-your-key-here
API_MODEL=gpt-4o
```

Then in the UI, switch the mode toggle to **API**.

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
│   ├── .env                     # Local config (gitignored)
│   ├── .env.example             # Config template
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── App.tsx               # Main app component
    │   ├── main.tsx              # Entry point
    │   ├── index.css             # Tailwind imports
    │   ├── types/index.ts        # Shared TypeScript types
    │   └── components/
    │       ├── AgeSelector.tsx
    │       ├── LanguageSelector.tsx
    │       ├── ModeSelector.tsx
    │       └── ExplanationOutput.tsx
    ├── index.html
    ├── vite.config.ts
    ├── tailwind.config.js
    └── package.json
```

---

## Example Prompts

| Question | Age | Language |
|---|---|---|
| Why do we sleep? | 3–5 | English |
| What is rain? | 0–2 | Chinese |
| Why do people get sick? | 3–5 | Farsi |
| Where does food go when we eat it? | 3–5 | English |

---

## Health Check

```bash
curl http://localhost:8000/health
# {"status":"ok"}
```
