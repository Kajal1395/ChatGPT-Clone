from django.urls import path
from rest_framework.routers import DefaultRouter
from .views import ConversationViewSet, stream_reply

router = DefaultRouter()
router.register("conversations", ConversationViewSet, basename="conversation")

urlpatterns = [path("conversations/<int:pk>/stream/", stream_reply)] + router.urls
