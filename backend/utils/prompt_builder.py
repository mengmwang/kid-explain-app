LANGUAGE_NAMES = {
    "en": "English",
    "zh": "Simplified Chinese",
    "fa": "Farsi (Persian)",
}

SYSTEM_CONTEXT = """You are an educational assistant for children.

Explain concepts based on age group:

- Toddler (0–2): very simple words, short sentences, concrete ideas
- Child (3–5): simple explanations, basic reasoning
- Older child (5–8): more detailed, introduce concepts

Rules:
- Be accurate but simple
- Avoid scary or inappropriate content
- Use examples kids understand
- Keep answers short and clear"""

AGE_TARGETS = {
    "0-2": "Toddler (0–2): use very simple words, very short sentences, and concrete ideas only.",
    "3-5": "Child (3–5): use simple explanations with basic reasoning and familiar examples.",
    "5-8": "Older child (5–8): give a more detailed explanation and introduce the concept clearly.",
}


def build_prompt(question: str, age_group: str, language: str) -> str:
    age_target = AGE_TARGETS.get(age_group, AGE_TARGETS["3-5"])
    lang_name = LANGUAGE_NAMES.get(language, "English")

    prompt = (
        f"{SYSTEM_CONTEXT}\n\n"
        f"Target age group — {age_target}\n\n"
        f"Answer ONLY in {lang_name}. Do not use any other language.\n\n"
        f"Question: {question}\n\n"
        f"Answer:"
    )
    return prompt
