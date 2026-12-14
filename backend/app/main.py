from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from dotenv import load_dotenv
from app.routes import upload, analyze, match
import os

load_dotenv()

app = FastAPI(
    title="AI Resume Analyzer API",
    description="Analyse des CVs avec l'IA",
    version="1.0.0"
)

origins = ["http://localhost:5173"]
frontend_url = os.getenv("FRONTEND_URL")
if frontend_url:
    origins.append(frontend_url)

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global error handler — catches all unhandled exceptions
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    return JSONResponse(
        status_code=500,
        content={"detail": f"Unexpected error: {str(exc)}"}
    )

app.include_router(upload.router, prefix="/api", tags=["Upload"])
app.include_router(analyze.router, prefix="/api", tags=["Analysis"])
app.include_router(match.router, prefix="/api", tags=["Matching"])

@app.get("/",tags=["General"])
def read_root():
    return {
        "message": "Welcome to AI Resume analyzer API",
        "status": "ok",
        "version": "1.0.0",
        "docs": "/docs"
    }

@app.get("/health", tags=["General"])
def health_check():
    gemini_key = os.getenv("GEMINI_API_KEY")
    return {
        "status": "healthy",
        "gemini_configured": gemini_key is not None
    }