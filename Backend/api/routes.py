"""FastAPI router – exposes the POST /api/analyze endpoint."""

from typing import List

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from services.ai_service import analyze_text

router = APIRouter(tags=["Analysis"])

# ---------------------------------------------------------------------------
# Request / Response models (mirrors AnalysisResult from ai_service)
# ---------------------------------------------------------------------------


class AnalyzeRequest(BaseModel):
    text: str = Field(
        ..., min_length=1, description="The input text to analyse (up to ~2 pages)"
    )


class HighlightResponse(BaseModel):
    sentence: str
    emoji: str


class AnalyzeResponse(BaseModel):
    summary: str
    sentiment: str
    highlights: List[HighlightResponse]


# ---------------------------------------------------------------------------
# Endpoint
# ---------------------------------------------------------------------------


@router.post(
    "/analyze",
    response_model=AnalyzeResponse,
    summary="Analyse text for summary, sentiment and highlighted sentences",
)
async def analyze_endpoint(request: AnalyzeRequest):
    """
    Accept up to ~2 pages of text and return:
    - A 4-line summary
    - An overall sentiment (`Positive`, `Neutral`, or `Negative`)
    - 1–3 highlight sentences paired with contextual emojis
    """
    if not request.text.strip():
        raise HTTPException(status_code=400, detail="Text cannot be empty.")

    try:
        result = await analyze_text(request.text)
        return result
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc)) from exc
