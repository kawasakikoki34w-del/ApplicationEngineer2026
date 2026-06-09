from rest_framework import status, mixins
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView
from rest_framework.generics import GenericAPIView
from rest_framework.viewsets import GenericViewSet
from django.shortcuts import get_object_or_404

from .models import Todo
from .serializers import TodoSerializer

# class TodoListView(APIView):
#     def get(self, request, *args, **kwargs):
#         queryset = Todo.objects.order_by("id")
#         serializer = TodoSerializer(queryset, many=True) # many=Trueで複数オブジェクトに対して処理
#         return Response(serializer.data)

#     def post(self, request, *args, **kwargs):
#         serializer = TodoSerializer(data=request.data)
#         serializer.is_valid(raise_exception=True) # validationに失敗した場合例外を投げる
#         serializer.save()
#         return Response(serializer.data, status=status.HTTP_201_CREATED)


# class TodoDetailAPIView(APIView):
#     def get(self, request, pk: int):
#         todo = get_object_or_404(Todo, pk=pk)
#         serializer = TodoSerializer(todo)
#         return Response(data=serializer.data, status=status.HTTP_200_OK)
    
#     def put(self, request, pk: int):
#         todo = get_object_or_404(Todo, pk=pk)
#         serializer = TodoSerializer(todo, data=request.data) # partial=Falseの時全てのフィールドを渡さなけらばならない
#         serializer.is_valid(raise_exception=True)
#         serializer.save()
#         return Response(serializer.data, status=status.HTTP_200_OK)
    
#     def patch(self, request, pk: int):
#         todo = get_object_or_404(Todo, pk=pk)
#         serializer = TodoSerializer(todo, data=request.data, partial=True) # partial=Trueの時渡さないフィールドがなくても良い
#         serializer.is_valid(raise_exception=True)
#         serializer.save()
#         return Response(serializer.data, status=status.HTTP_200_OK)
    
#     def delete(self, request, pk: int):
#         todo = get_object_or_404(Todo, pk=pk)
#         todo.delete()
#         return Response(status=status.HTTP_204_NO_CONTENT)


# class TodoListCreateAPIView(mixins.ListModelMixin, mixins.CreateModelMixin, GenericAPIView):
#     queryset = Todo.objects.all()
#     serializer_class = TodoSerializer

#     def get(self, request, *args, **kwargs):
#         return self.list(request, *args, **kwargs)
    
#     def post(self, request, *args, **kwargs):
#         return self.create(request, *args, **kwargs)
    
#     def perform_create(self, serializer):
#         serializer.save()


class TodoViewSet(
    mixins.ListModelMixin,
    mixins.RetrieveModelMixin,
    mixins.CreateModelMixin,
    mixins.UpdateModelMixin,
    mixins.DestroyModelMixin,
    GenericViewSet,
):
    queryset = Todo.objects.all()
    serializer_class = TodoSerializer
