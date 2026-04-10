from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from typing import Literal
from services.llm_service import generate_explanation

router = APIRouter()


class ExplainRequest(BaseModel):
    question: str = Field(..., min_length=1, max_length=500)
    age_group: Literal["0-2", "3-5", "5-8"]
    language: Literal["en", "zh", "fa"]
    mode: Literal["ollama", "api"] = "ollama"


class ExplainResponse(BaseModel):
    explanation: str
    question: str
    age_group: str
    language: str
    mode: str


@router.post("/explain", response_model=ExplainResponse)
async def explain(request: ExplainRequest):
    try:
        explanation = await generate_explanation(
            question=request.question,
            age_group=request.age_group,
            language=request.language,
            mode=request.mode,
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(
            status_code=502,
            detail=f"LLM request failed: {str(e)}",
        )

    return ExplainResponse(
        explanation=explanation,
        question=request.question,
        age_group=request.age_group,
        language=request.language,
        mode=request.mode,
    )
