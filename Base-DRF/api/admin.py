from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import Todo, User

# Register your models here.
admin.site.register(Todo)
admin.site.register(User, UserAdmin)