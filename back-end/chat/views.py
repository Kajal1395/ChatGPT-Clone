from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Conversation
from .serializers import (
    ConversationSerializer,
    ConversationDetailSerializer,
    MessageSerializer,
)


class ConversationViewSet(viewsets.ModelViewSet):
    queryset = Conversation.objects.all()

    def get_serializer_class(self):
        if self.action == "retrieve":
            return ConversationDetailSerializer
        if self.action=='message':
            return MessageSerializer
        return ConversationSerializer

    @action(detail=True, methods=['get',"post"])
    def messages(self, request, pk=None):
        conversation = self.get_object()
        
        if request.method=='GET':
            serializer=MessageSerializer(conversation.message.all(),many=True)
            return Response(serializer.data)
        
        serializer = MessageSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save(conversation=conversation)
        conversation.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
