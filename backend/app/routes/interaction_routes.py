from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.database import get_db

from app.services.interaction_service import (
    save_interaction,
    edit_interaction,
    get_hcp_profile,
    followup_recommendation,
    generate_interaction_summary
)

router = APIRouter()


class ChatRequest(BaseModel):
    message: str


class EditRequest(BaseModel):
    interaction_id: int
    updated_notes: str


@router.post("/chat")
def chat_with_agent(
    data: ChatRequest,
    db: Session = Depends(get_db)
):

    interaction = save_interaction(
        db,
        data.message
    )

    return{
            "id": interaction.id,
            "doctor_name": interaction.ai_data["doctor_name"],
            "interaction_type": interaction.ai_data["interaction_type"],
            "date": interaction.ai_data["date"],
            "time": interaction.ai_data["time"],
            "topics_discussed": interaction.ai_data["topics_discussed"],
            "materials_shared": interaction.ai_data["materials_shared"],
            "sentiment": interaction.ai_data["sentiment"],
            "outcomes": interaction.ai_data["outcomes"],
            "follow_up": interaction.ai_data["follow_up_actions"],
            "summary": interaction.ai_data["summary"]
        }


@router.put("/edit-interaction")
def update_interaction(
    data: EditRequest,
    db: Session = Depends(get_db)
):

    interaction = edit_interaction(
        db,
        data.interaction_id,
        data.updated_notes
    )

    if not interaction:
        return {
            "error": "Interaction not found"
        }

    return {
    "id": interaction.id,
    "doctor_name": interaction.doctor_name,
    "interaction_type": interaction.interaction_type,
    "date": interaction.ai_data["date"],
    "time": interaction.ai_data["time"],
    "topics_discussed": interaction.ai_data["topics_discussed"],
    "materials_shared": interaction.ai_data["materials_shared"],
    "sentiment": interaction.ai_data["sentiment"],
    "outcomes": interaction.ai_data["outcomes"],
    "follow_up": interaction.follow_up,
    "updated_summary": interaction.summary
}


@router.get("/hcp-profile/{doctor_name}")
def hcp_profile(
    doctor_name: str,
    db: Session = Depends(get_db)
):

    interactions = get_hcp_profile(
        db,
        doctor_name
    )

    return {
        "doctor_name": doctor_name,
        "total_interactions": len(interactions),
        "interactions": [
            {
                "id": i.id,
                "notes": i.notes,
                "summary": i.summary
            }
            for i in interactions
        ]
    }


@router.get("/followup-recommendation/{interaction_id}")
def get_followup_recommendation(
    interaction_id: int,
    db: Session = Depends(get_db)
):

    recommendation = followup_recommendation(
        db,
        interaction_id
    )

    if not recommendation:
        return {
            "error": "Interaction not found"
        }

    return {
        "interaction_id": interaction_id,
        "recommendation": recommendation
    }


@router.get("/interaction-summary/{interaction_id}")
def interaction_summary(
    interaction_id: int,
    db: Session = Depends(get_db)
):

    summary = generate_interaction_summary(
        db,
        interaction_id
    )

    if not summary:
        return {
            "error": "Interaction not found"
        }

    return summary