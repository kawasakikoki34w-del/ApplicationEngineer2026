from django.urls import path, include
from rest_framework.routers import SimpleRouter

from . import views

router = SimpleRouter()
router.register("todos", views.TodoViewSet, basename="todo")

urlpatterns = [
    path("", include(router.urls)),
]
