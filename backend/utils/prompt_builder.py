LANGUAGE_NAMES = {
    "en": "English",
    "zh": "Simplified Chinese",
    "fa": "Farsi (Persian)",
}

AGE_INSTRUCTIONS = {
    "0-2": (
        "You are explaining to a baby or very young toddler (0–2 years old). "
        "Use extremely simple words — only words a toddler would know. "
        "Keep sentences very short (3–6 words each). "
        "Repeat key ideas in slightly different ways to reinforce them. "
        "Use a warm, soothing, sing-song tone. "
        "Avoid any complex concepts. "
        "Use examples like animals, food, toys, or family members."
    ),
    "3-5": (
        "You are explaining to a preschooler (3–5 years old). "
        "Use simple, clear language a young child would understand. "
        "Keep your answer short — 3 to 5 sentences. "
        "Use one easy analogy or comparison to something familiar (e.g., toys, food, animals, family). "
        "Be friendly, encouraging, and curious in tone. "
        "Avoid jargon or technical terms."
    ),
}


def build_prompt(question: str, age_group: str, language: str) -> str:
    age_instruction = AGE_INSTRUCTIONS.get(age_group, AGE_INSTRUCTIONS["3-5"])
    lang_name = LANGUAGE_NAMES.get(language, "English")

    prompt = (
        f"{age_instruction}\n\n"
        f"Answer ONLY in {lang_name}. Do not use any other language.\n\n"
        f"Question: {question}\n\n"
        f"Answer:"
    )
    return prompt
