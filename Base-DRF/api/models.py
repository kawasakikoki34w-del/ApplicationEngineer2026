from django.db import models

# Create your models here.
class Todo(models.Model):
    title = models.CharField(max_length=100)
    is_done = models.BooleanField()

    def __str__(self) -> str:
        return self.title