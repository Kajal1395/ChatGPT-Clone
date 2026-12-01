import json
import logging
from django.http import StreamingHttpResponse
from django.shortcuts import get_object_or_404
from rest_framework import viewsets, status
from rest_framework.decorators import action, api_view
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .models import Conversation, Message
from .serializers import (
    ConversationSerializer,
    ConversationDetailSerializer,
    MessageSerializer,
)
from .services.llm_service import GroqService

logger = logging.getLogger(__name__)
HISTORY_LIMIT = 20


def sse(payload):
    return f"data:{json.dumps(payload)}\n\n"


class ConversationViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Conversation.objects.filter(user=self.request.user).prefetch_related(
            "messages"
        )

    def get_serializer_class(self):
        if self.action == "retrieve":
            return ConversationDetailSerializer
        if self.action == "message":
            return MessageSerializer
        return ConversationSerializer

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    @action(detail=True, methods=["get", "post"])
    def messages(self, request, pk=None):
        conversation = self.get_object()

        if request.method == "GET":
            serializer = MessageSerializer(conversation.messages.all(), many=True)
            return Response(serializer.data)

        serializer = MessageSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save(conversation=conversation)
        conversation.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)


@api_view(["POST"])
def stream_reply(request, pk):
    conversation = get_object_or_404(Conversation, pk=pk, user=request.user)
    content = (request.data.get("content") or "").strip()
    if not content:
        return Response(
            {"content": ["This field is required."]}, status=status.HTTP_400_BAD_REQUEST
        )
    Message.objects.create(conversation=conversation, role="user", content=content)
    if conversation.title == "New Chat":
        conversation.title = content[:40]
        conversation.save(update_fields=["title", "updated_at"])
    history = [
        {"role": m.role, "content": m.content}
        for m in list(conversation.messages.all())[-HISTORY_LIMIT:]
    ]

    def event_stream():
        reply = ""
        try:
            for token in GroqService().stream_response(history):
                reply += token
                yield sse({"token": token})
        except Exception:
            logger.exception("Model request failed")
            yield sse({"error": "The model request failed. Please  try again"})
        finally:
            if reply:
                Message.objects.create(
                    conversation=conversation, role="assistant", content=reply
                )
                conversation.save(update_fields=["updated_at"])
        yield "data:[DONE]\n\n"

    response = StreamingHttpResponse(event_stream(), content_type="text/event-stream")
    response["Cache-Control"] = "no-cache"
    response["X-Accel-Buffering"] = "no"
    return response
