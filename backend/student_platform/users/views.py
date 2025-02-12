from rest_framework.permissions import IsAuthenticated
from rest_framework.test import APIRequestFactory
from rest_framework.views import APIView
from rest_framework.viewsets import ModelViewSet
from rest_framework.response import Response
from rest_framework import status

from django.urls import reverse

from authentication.views import CustomTokenObtainPairView

from .serializers import UserSerializer, ChangePasswordSerializer
from .models import User


class UserViewSet(ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    authentication_classes = ()
    permission_classes = ()

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()

        token_obtain_view = CustomTokenObtainPairView.as_view()
        factory = APIRequestFactory()
        token_request = factory.post(reverse('login'), {
            'phone': request.data.get('phone'),
            'password': request.data.get('password')
        })

        token_response = token_obtain_view(token_request)
        return token_response


class ChangePasswordView(APIView):
    serializer_class = ChangePasswordSerializer
    permission_classes = [IsAuthenticated]

    def post(self, request, *args, **kwargs):
        user = request.user
        serializer = self.serializer_class(data=request.data, context={'request': request})
        serializer.is_valid(raise_exception=True)

        password = serializer.validated_data.get('password')
        user.set_password(password)
        user.save()
        return Response({"detail": "Password updated successfully"}, status=status.HTTP_200_OK)
