"""AI service – wraps AzureChatOpenAI with structured Pydantic output parsing."""

from typing import List, Literal

from langchain_core.prompts import ChatPromptTemplate
from langchain_openai import AzureChatOpenAI
from pydantic import BaseModel, Field

from core.config import settings

# ---------------------------------------------------------------------------
# Pydantic output schema
# ---------------------------------------------------------------------------


class Highlight(BaseModel):
    """A single sentence extracted from the text, paired with a contextual emoji."""

    sentence: str = Field(description="The exact highlighted sentence from the text")
    emoji: str = Field(description="A single relevant emoji for this sentence")


class AnalysisResult(BaseModel):
    """Strictly-typed response returned by the LLM via structured outputs."""

    summary: str = Field(
        description=(
            "A 4-line summary of the text. "
            "Each line MUST be a separate, complete sentence. "
            "Lines are separated by the newline character '\\n'. "
            "There must be exactly 4 lines – no more, no fewer."
        )
    )
    sentiment: Literal["Positive", "Neutral", "Negative"] = Field(
        description="The overall sentiment of the text – exactly one of: Positive, Neutral, Negative"
    )
    highlights: List[Highlight] = Field(
        description=(
            "Between 1 and 3 specific sentences copied verbatim from the text "
            "that most strongly justify the chosen sentiment. "
            "Each entry is paired with exactly one contextual emoji."
        )
    )


# ---------------------------------------------------------------------------
# LLM client
# ---------------------------------------------------------------------------

llm = AzureChatOpenAI(
    azure_deployment=settings.AZURE_OPENAI_DEPLOYMENT_NAME,
    model=settings.AZURE_OPENAI_MODEL_NAME,
    azure_endpoint=settings.AZURE_OPENAI_ENDPOINT,
    openai_api_version=settings.AZURE_OPENAI_API_VERSION,
    api_key=settings.AZURE_OPENAI_API_KEY,
    temperature=0.3,  # lower = more deterministic / consistent structure
)

# ---------------------------------------------------------------------------
# Prompt
# ---------------------------------------------------------------------------

SYSTEM_PROMPT = """\
You are an expert text analyst. When given a piece of text you MUST respond \
with a structured JSON object that satisfies the following rules exactly:

1. **summary** – Write exactly 4 complete sentences that summarise the text. \
   Separate each sentence with a single newline character ('\\n'). \
   Do NOT write more than 4 lines and do NOT write fewer than 4 lines.

2. **sentiment** – Choose exactly one of: "Positive", "Neutral", or "Negative". \
   This reflects the overall mood / tone of the entire text.

3. **highlights** – Select between 1 and 3 sentences copied verbatim from the \
   input text. These sentences should be the most powerful evidence for your \
   chosen sentiment. Pair each with a single, contextually appropriate emoji.

Respond only with valid JSON that matches the required schema. \
Do not include any explanation outside the JSON structure.\
"""

prompt = ChatPromptTemplate.from_messages(
    [
        ("system", SYSTEM_PROMPT),
        ("human", "Analyze the following text:\n\n{text}"),
    ]
)

# ---------------------------------------------------------------------------
# Runnable chain
# ---------------------------------------------------------------------------

_chain = prompt | llm.with_structured_output(AnalysisResult)


async def analyze_text(text: str) -> dict:
    """Invoke the LLM chain and return a plain dict matching the API response schema."""
    result: AnalysisResult = await _chain.ainvoke({"text": text})
    return result.model_dump()
