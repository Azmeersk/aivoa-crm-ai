from pydantic import BaseModel

class InteractionCreate(BaseModel):
    doctor_name: str
    hospital: str
    interaction_type: str
    notes: str
    follow_up: str

class InteractionResponse(InteractionCreate):
    id: int
    summary: str

    class Config:
        from_attributes = True