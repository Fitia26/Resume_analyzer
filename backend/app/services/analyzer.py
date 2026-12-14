import json
import os
import re
from openai import AsyncOpenAI, RateLimitError, AuthenticationError
from fastapi import HTTPException
from dotenv import load_dotenv

load_dotenv()

client = AsyncOpenAI(
    api_key=os.getenv("GEMINI_API_KEY"),
    base_url="https://generativelanguage.googleapis.com/v1beta/openai/"
)

# SYSTEM_PROMPT = """
# You are a senior recruiter with 10 years of experience.
# Analyze the CV provided and return ONLY a valid JSON object.
# Do not add any text before or after the JSON.

# The JSON must follow this exact structure:
# {
#     "overall_score": <integer between 0 and 100>,
#     "score_label": <"Excellent" | "Good profile" | "Average" | "Needs improvement">,
#     "axes": {
#         "clarity": <integer between 0 and 100>,
#         "skills": <integer between 0 and 100>,
#         "experience": <integer between 0 and 100>,
#         "impact": <integer between 0 and 100>
#     },
#     "skills": {
#         "hard_skills": [<list of technical skills found>],
#         "soft_skills": [<list of soft skills found>],
#         "languages": [<list of languages with level, ex: "French — Native">]
#     },
#     "feedback": [
#         {"text": <feedback text>, "type": <"strength" | "improvement" | "critical">}
#     ],
#     "stats": {
#         "ats_score": <"High" | "Medium" | "Low">,
#         "pages": <estimated number of pages>,
#         "word_count": <number of words>,
#         "reading_time": <ex: "~45 sec">,
#         "skills_count": <total number of skills found>
#     }
# }
# """

SYSTEM_PROMPT = """
You are a senior recruiter with 10 years of experience.
Analyze the CV provided and return ONLY a valid JSON object.
Do not add any text before or after the JSON.
Do not wrap the JSON in markdown code blocks.

Language rules:
- The CV may be written in any language (French, English, etc.).
- ALWAYS write every text field of your answer in English: feedback texts, score_label and reading_time.
- Keep all JSON keys and the values "strength", "improvement", "critical", "High", "Medium", "Low" exactly as specified, never translate them.
- Keep skill names as they appear in the CV (e.g. "React", "FastAPI").
- Write the feedback as short, direct advice starting with a verb when possible (e.g. "Add...", "Quantify...").

The JSON must follow this exact structure:
{
    "overall_score": <integer between 0 and 100>,
    "score_label": <"Excellent" | "Good profile" | "Average" | "Needs improvement">,
    "axes": {
        "clarity": <integer between 0 and 100>,
        "skills": <integer between 0 and 100>,
        "experience": <integer between 0 and 100>,
        "impact": <integer between 0 and 100>
    },
    "skills": {
        "hard_skills": [<list of technical skills found>],
        "soft_skills": [<list of soft skills found>],
        "languages": [<list of languages with level, ex: "French — Native">]
    },
    "feedback": [
        {"text": <feedback text>, "type": <"strength" | "improvement" | "critical">}
    ],
    "stats": {
        "ats_score": <"High" | "Medium" | "Low">,
        "pages": <estimated number of pages>,
        "word_count": <number of words>,
        "reading_time": <ex: "~45 sec">,
        "skills_count": <total number of skills found>
    }
}
"""

async def analyze_resume(text: str) -> dict:
    """
    Sends the CV text to gemini-3.8-flash and returns the analysis as a dict.
    """

    try:
        response = await client.chat.completions.create(
            model="gemini-3.8-flash",
            messages=[
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": f"Here is the CV to analyze:\n\n{text}"} # the CV text
            ],
            temperature=0.3
        )
            
        raw = response.choices[0].message.content
        raw = re.sub(r"```json\s*", "", raw)
        raw = re.sub(r"```\s*", "", raw)
        raw = raw.strip()
        data= json.loads(raw)

        return data
    except RateLimitError:
        raise HTTPException(
            status_code=402,
            detail="gemini quota exceeded. Please add credits at platform.openai.com."
        )
    except AuthenticationError:
        raise HTTPException(
            status_code=401,
            detail="Invalid Gemini API key. Please check your .env file."
        )
    except json.JSONDecodeError as e:
        raise HTTPException(
            status_code=500,
            detail=f"AI returned invalid JSON: {str(e)}"
        )
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"AI service error: {str(e)}"
        )
    
