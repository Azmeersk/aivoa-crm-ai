# AI-First CRM HCP Module

AI-powered Healthcare CRM system for logging Healthcare Professional (HCP) interactions using conversational AI.

## Tech Stack

### Frontend
- React
- Tailwind CSS

### Backend
- FastAPI
- Python

### AI & Workflow
- LangGraph
- Groq LLM
- llama-3.3-70b-versatile

### Database
- SQLite

---

# Features

- AI conversational interaction logging
- Automatic CRM field extraction
- HCP interaction management
- Conversational interaction editing
- AI-generated summaries
- Sentiment analysis
- Follow-up recommendations
- HCP profile retrieval
- Swagger API documentation

---

# LangGraph Agent Workflow

The LangGraph agent acts as the orchestration layer for the AI-first CRM system. It processes conversational healthcare interaction data, invokes AI-powered tools, structures CRM insights, and manages HCP engagement workflows.

---

# LangGraph AI Tools

## 1. Log Interaction Tool
Captures conversational interaction details and extracts structured CRM fields.

## 2. Edit Interaction Tool
Allows conversational correction of interactions without duplicate records.

## 3. HCP Profile Retrieval Tool
Retrieves interaction history for healthcare professionals.

## 4. Follow-up Recommendation Tool
Generates AI-powered next best actions.

## 5. Interaction Summary Tool
Creates AI-generated summaries and sentiment analysis.

---

# Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

# Backend Setup

```bash
cd backend

venv\Scripts\activate

uvicorn app.main:app --reload
```

---

# API Documentation

```text
http://127.0.0.1:8000/docs
```

---

# Main API Routes

- POST `/chat`
- PUT `/edit-interaction`
- GET `/hcp-profile/{doctor_name}`
- GET `/followup-recommendation/{interaction_id}`
- GET `/interaction-summary/{interaction_id}`

---

# Project Outcome

This project demonstrates an AI-first healthcare CRM workflow using conversational AI, structured CRM extraction, LangGraph orchestration, and Groq LLM integration.
