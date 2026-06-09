from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView

from .models import Todo
from .serializers import TodoSerializer

class TodoListView(APIView):
    def get(self, request: Request, *args, **kwargs) -> Response:
        queryset = Todo.objects.all()
        serializer = TodoSerializer(queryset, many=True) # many=Trueでリストに対して処理
        return Response(serializer.data)

    def post(self, request: Request, *args, **kwargs) -> Response:
        serializer = TodoSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data, status=201)
