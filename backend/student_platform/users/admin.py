from django.contrib import admin
from .forms import CustomUserAdmin
from .models import User

admin.site.register(User, CustomUserAdmin)
