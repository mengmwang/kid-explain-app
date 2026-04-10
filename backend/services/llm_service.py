import os
import httpx
from dotenv import load_dotenv
from utils.prompt_builder import build_prompt


def _settings() -> dict:
    load_dotenv(override=True)
    return {
        "ollama_base_url": os.getenv("OLLAMA_BASE_URL", "http://localhost:11434"),
        "ollama_model": os.getenv("OLLAMA_MODEL", "phi4:latest"),
        "api_key": os.getenv("API_KEY", ""),
        "api_model": os.getenv("API_MODEL", ""),
        "api_base_url": os.getenv("API_BASE_URL", ""),
    }


async def generate_with_ollama(prompt: str) -> str:
    cfg = _settings()
    url = f"{cfg['ollama_base_url']}/api/generate"
    payload = {
        "model": cfg["ollama_model"],
        "prompt": prompt,
        "stream": False,
    }
    async with httpx.AsyncClient(timeout=60.0) as client:
        response = await client.post(url, json=payload)
        response.raise_for_status()
        data = response.json()
        return data.get("response", "").strip()


async def generate_with_api(prompt: str) -> str:
    """
    Stub for API-based LLM generation.
    Configure API_BASE_URL, API_KEY, and API_MODEL in .env to use.
    Example: compatible with OpenAI-style /v1/chat/completions endpoint.
    """
    cfg = _settings()
    if not cfg["api_base_url"] or not cfg["api_key"]:
        raise ValueError(
            "API_BASE_URL and API_KEY must be set in .env to use API mode."
        )

    url = f"{cfg['api_base_url']}/v1/chat/completions"
    headers = {
        "Authorization": f"Bearer {cfg['api_key']}",
        "Content-Type": "application/json",
    }
    payload = {
        "model": cfg["api_model"],
        "messages": [{"role": "user", "content": prompt}],
        "temperature": 0.7,
    }
    async with httpx.AsyncClient(timeout=60.0) as client:
        response = await client.post(url, headers=headers, json=payload)
        response.raise_for_status()
        data = response.json()
        return data["choices"][0]["message"]["content"].strip()


async def generate_explanation(
    question: str, age_group: str, language: str, mode: str
) -> str:
    prompt = build_prompt(question, age_group, language)

    if mode == "api":
        return await generate_with_api(prompt)
    else:
        return await generate_with_ollama(prompt)
