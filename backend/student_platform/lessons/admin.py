from django.contrib import admin
from .models import *


class LessonAdmin(admin.ModelAdmin):
    prepopulated_fields = {'slug': ('name',)}


admin.site.register(Unit)
admin.site.register(Lesson, LessonAdmin)
admin.site.register(ActivationCode)
admin.site.register(Appendix)
