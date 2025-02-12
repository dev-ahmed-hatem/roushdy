from rest_framework.routers import DefaultRouter
from .views import UserViewSet, ChangePasswordView
from django.urls import path, include

router = DefaultRouter()
router.register('users', UserViewSet, basename='users')
urlpatterns = [
    path('', include(router.urls)),
    path('change-password/', ChangePasswordView.as_view(), name='change-password'),
]
