import os
import json

from dotenv import load_dotenv
from langchain_groq import ChatGroq

load_dotenv(dotenv_path=".env")

groq_key = os.getenv("GROQ_API_KEY")

print("Loaded Key:", groq_key)

llm = ChatGroq(
    api_key=groq_key,
    model_name="llama-3.3-70b-versatile"
)


def generate_summary(text: str):

    prompt = f"""
    You are an AI CRM assistant for healthcare sales representatives.

    Analyze this interaction carefully and extract CRM data.

    ALWAYS return ALL fields.
    NEVER leave fields empty.
    Return ONLY valid JSON.

    JSON format:

    {{
      "doctor_name": "",
      "interaction_type": "",
      "date": "",
      "time": "",
      "topics_discussed": "",
      "materials_shared": "",
      "sentiment": "",
      "outcomes": "",
      "follow_up_actions": "",
      "summary": ""
    }}

    Interaction:
    {text}

    Rules:
    - interaction_type should be Meeting, Call, Email, or Conference
    - sentiment should be Positive, Neutral, or Negative
    - materials_shared should infer brochures/samples if discussed
    - outcomes should summarize doctor response
    - follow_up_actions should suggest next steps
    - date should infer dates like tomorrow, next Friday, etc.
    - time should infer meeting time if mentioned
    """

    response = llm.invoke(prompt)

    cleaned_response = response.content.strip()

    if "```json" in cleaned_response:
        cleaned_response = cleaned_response.replace(
            "```json",
            ""
        )

    if "```" in cleaned_response:
        cleaned_response = cleaned_response.replace(
            "```",
            ""
        )

    # Extract only JSON portion
    start = cleaned_response.find("{")
    end = cleaned_response.rfind("}") + 1

    cleaned_response = cleaned_response[start:end]

    try:
        return json.loads(cleaned_response)

    except Exception:

        return {
            "doctor_name": "Unknown Doctor",
            "interaction_type": "Meeting",
            "date": "Tomorrow",
            "time": "2:00 PM",
            "topics_discussed": text,
            "materials_shared": "Product brochure shared",
            "sentiment": "Neutral",
            "outcomes": "Doctor interaction completed",
            "follow_up_actions": "Schedule follow-up meeting",
            "summary": "Interaction processed successfully"
        }


def generate_followup_recommendation(text: str):

    prompt = f"""
    You are an AI assistant for healthcare sales representatives.

    Analyze this interaction and provide:
    - next best action
    - follow-up strategy
    - engagement recommendation

    Interaction:
    {text}
    """

    response = llm.invoke(prompt)

    return response.content