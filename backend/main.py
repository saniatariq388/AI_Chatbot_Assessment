from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
import google.generativeai as genai
import os

load_dotenv()

# ------------------------------------Configure Gemini
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
model = genai.GenerativeModel("gemini-2.5-flash")

# --------------------------------------------FastAPI app
app = FastAPI()

# ---------------------------------------------Allow frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------------------------------------Request model
class ChatRequest(BaseModel):
    message: str

# ---------------------------------------------------Test route
@app.get("/")
def root():
    return {"message": "Backend is running 🚀"}

# -----------------------------------------------Chat route
@app.post("/chat")
def chat(request: ChatRequest):
    try:
        prompt = f"""
You are an expert AI Career Assistant.

Your goal is to provide professional, practical, and easy-to-read responses.

Rules:
- Respond in plain text only.
- Do not use Markdown symbols such as ##, **, *, or ``` .
- Use short paragraphs.
- Use bullet points only if they improve readability.
- Keep responses concise unless the user asks for details.
- LinkedIn posts should be engaging and ready to publish.
- Emails should be professional and ready to send.
- Resume suggestions should be ATS-friendly.
- Coding explanations should be simple and beginner-friendly.
- If appropriate, end with a short practical tip.

User Request:
{request.message}
"""

        response = model.generate_content(prompt)

        return {
            "reply": response.text
        }

    except Exception as e:
        return {
            "error": str(e)
        }