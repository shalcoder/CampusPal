import os
import logging
from langchain_community.chat_models import ChatOllama
try:
    from langchain_google_genai import ChatGoogleGenerativeAI
except ImportError:
    ChatGoogleGenerativeAI = None
from dotenv import load_dotenv

load_dotenv()

logger = logging.getLogger(__name__)

# LLM Config from .env
LLM_ENDPOINT = os.getenv("LLM_ENDPOINT", "http://localhost:11434")
DEFAULT_MODEL = os.getenv("DEFAULT_LLM_MODEL", "llama3.1:8b")

def get_llm():
    """Returns an LLM instance, preferring Gemini API if available, else Ollama"""
    gemini_key = os.getenv("GEMINI_API_KEY")
    
    if gemini_key and ChatGoogleGenerativeAI:
        try:
            logger.info("Initializing Google Gemini API")
            return ChatGoogleGenerativeAI(
                model="gemini-2.5-flash", 
                temperature=0.2,
                google_api_key=gemini_key
            )
        except Exception as e:
            logger.error(f"Failed to initialize Gemini: {e}")
            
    # Fallback to local Ollama
    try:
        logger.info(f"Initializing Local LLM: {DEFAULT_MODEL} at {LLM_ENDPOINT}")
        return ChatOllama(
            base_url=LLM_ENDPOINT,
            model=DEFAULT_MODEL,
            temperature=0.2, # Lower for decision precision
            repeat_penalty=1.1,
            num_ctx=8192 # Large context for trace evaluation
        )
    except Exception as e:
        logger.error(f"Failed to initialize Local LLM: {e}")
        return None
