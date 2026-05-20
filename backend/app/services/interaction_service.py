from sqlalchemy.orm import Session

from app.models import Interaction

from app.services.llm_service import (
    generate_summary,
    generate_followup_recommendation
)


def save_interaction(
    db: Session,
    message: str
):

    ai_data = generate_summary(message)

    interaction = Interaction(
        doctor_name=ai_data["doctor_name"],
        interaction_type=ai_data["interaction_type"],
        notes=message,
        summary=ai_data["summary"],
        follow_up=ai_data["follow_up_actions"]
    )

    db.add(interaction)
    db.commit()
    db.refresh(interaction)

    # IMPORTANT
    interaction.ai_data = ai_data

    return interaction


def edit_interaction(
    db: Session,
    interaction_id: int,
    updated_notes: str
):

    interaction = db.query(Interaction).filter(
        Interaction.id == interaction_id
    ).first()

    if not interaction:
        return None

    interaction.notes = updated_notes

    updated_ai = generate_summary(updated_notes)

    # Update all fields
    interaction.summary = updated_ai["summary"]

    interaction.doctor_name = updated_ai["doctor_name"]

    interaction.interaction_type = updated_ai["interaction_type"]

    interaction.follow_up = updated_ai["follow_up_actions"]

    # Temporary frontend AI data
    interaction.ai_data = updated_ai

    db.commit()

    db.refresh(interaction)

    return interaction


def get_hcp_profile(
    db: Session,
    doctor_name: str
):

    interactions = db.query(Interaction).filter(
        Interaction.doctor_name == doctor_name
    ).all()

    return interactions


def followup_recommendation(
    db: Session,
    interaction_id: int
):

    interaction = db.query(Interaction).filter(
        Interaction.id == interaction_id
    ).first()

    if not interaction:
        return None

    recommendation = generate_followup_recommendation(
        interaction.notes
    )

    return recommendation


def generate_interaction_summary(
    db: Session,
    interaction_id: int
):

    interaction = db.query(Interaction).filter(
        Interaction.id == interaction_id
    ).first()

    if not interaction:
        return None

    return {
        "doctor_name": interaction.doctor_name,
        "interaction_type": interaction.interaction_type,
        "summary": interaction.summary
    }