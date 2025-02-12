from django.contrib.auth.forms import UserCreationForm, UserChangeForm
from .models import User
from django.contrib.auth.admin import UserAdmin


class CustomUserAdmin(UserAdmin):
    add_form = UserCreationForm
    form = UserChangeForm
    model = User
    list_display = ('name', 'phone', 'email')
    search_fields = ('name', 'phone', 'email')
    ordering = ('name', 'phone')
    filter_horizontal = ()
    list_filter = ()

    fieldsets = [
        ("Personal Information", {'fields': ['name', 'email']}),
        ("Authentication", {'fields': ['phone', 'password']}),
        ("Permissions", {'fields': ['is_superuser', 'user_permissions']}),
        ("Platform", {'fields': ['registered_lessons']}),
    ]
    add_fieldsets = [
        (None, {'fields': ['name', 'phone', 'password1', 'password2', 'email', 'is_superuser', "registered_lessons"]}),
    ]
