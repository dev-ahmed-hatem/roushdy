from .views import GradeUnits, RegisteredLesson, RegisterLesson, LessonList, ActivationCodeViewSet, GenerateCodes
from django.urls import path, include

from rest_framework.routers import DefaultRouter

router = DefaultRouter()
router.register('activation-code', ActivationCodeViewSet, basename='activation-code')

urlpatterns = [
    path('', include(router.urls)),
    path("lesson-list/", LessonList.as_view(), name="lesson-list"),
    path("grade-units/", GradeUnits.as_view(), name="grade-units"),
    path("registered-lesson/", RegisteredLesson.as_view(), name="registered-lesson"),
    path("register-lesson/", RegisterLesson.as_view(), name="register-lesson"),
    path("generate-codes/", GenerateCodes.as_view(), name="generate-codes"),
]
