import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from routes.explain import router as explain_router

app = FastAPI(
    title="KidExplain API",
    description="Explains concepts to toddlers in simple language using LLMs.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(explain_router, prefix="/api")


@app.get("/health")
async def health():
    return {"status": "ok"}


@app.get("/api/config")
async def config():
    load_dotenv(override=True)
    return {"model": os.environ.get("OLLAMA_MODEL", "unknown")}
