from groq import Groq
from django.conf import settings

SYSTEM_PROMPT = "You are a helpful AI assistant. Format answers in Markdown when it helps ,such as lists,tables and code blocks"


class GroqService:

    def __init__(self):
        self.client = Groq(api_key=settings.GROQ_API_KEY)

    def _build_messages(self, history):
        return [{"role": "system", "content": SYSTEM_PROMPT}, *history]

    def generate_response(self, message, history=None):
        """Wait for the full reply (useful for short tasks and not for chat UI)."""

        messages = self._build_messages(history or [])
        messages.append({"role": "user", "content": message})

        response = self.client.chat.completions.create(
            model=settings.GROQ_MODEL,
            messages=messages,
            temperature=0.7,
            max_completion_tokens=2048,
        )
        return response.choices[0].message.content

    def stream_response(self, history):
        """Yield the reply token by token"""

        stream = self.client.chat.completions.create(
            model=settings.GROQ_MODEL,
            messages=self._build_messages(history),
            temperature=0.7,
            max_completion_tokens=2048,
            stream=True,
        )
        for chunk in stream:
            if not chunk.choices:
                continue
            token = chunk.choices[0].delta.content
            if token:
                yield token
