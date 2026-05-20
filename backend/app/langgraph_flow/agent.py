from typing import TypedDict
from langgraph.graph import StateGraph, END

from app.services.llm_service import generate_summary


class AgentState(TypedDict):
    user_input: str
    summary: str


def log_interaction(state: AgentState):
    summary = generate_summary(state["user_input"])

    return {
        "summary": summary
    }


graph = StateGraph(AgentState)

graph.add_node("log_interaction", log_interaction)

graph.set_entry_point("log_interaction")

graph.add_edge("log_interaction", END)

app_graph = graph.compile()