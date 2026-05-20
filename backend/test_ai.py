from app.services.llm_service import generate_summary

text = """
Met Dr Rao at Apollo Hospital.
Discussed CardioX for diabetic patients.
Doctor showed positive interest.
Follow-up next Tuesday.
"""

result = generate_summary(text)

print(result)