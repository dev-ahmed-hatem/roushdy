from rest_framework import status, viewsets
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import AllowAny, IsAuthenticated

from student_platform.custom_pagination import CustomPagination
from student_platform.custom_permissions import IsSuperUser
from .models import Unit, Lesson, ActivationCode
from .serializers import UnitSerializer, LessonSerializer, ActivationCodeSerializer

from django.db.models import Q


class GradeUnits(APIView):
    permission_classes = (AllowAny,)

    def get(self, request, *args, **kwargs):
        grade = self.request.query_params.get('class', None)
        if not grade:
            return Response({'error': 'Grade must be provided.'}, status=status.HTTP_400_BAD_REQUEST)

        grade = int(grade)
        units = Unit.objects.filter(grade=grade)
        units_serializer = UnitSerializer(units, many=True, context={'request': request}).data

        for unit in units_serializer:
            unit_lessons = Lesson.objects.filter(unit=unit['id'])
            lessons_serializer = LessonSerializer(unit_lessons, many=True, context={'request': request}).data
            unit['lessons'] = lessons_serializer

        return Response(data=units_serializer)


class RegisteredLesson(APIView):
    permission_classes = (IsAuthenticated,)

    def post(self, request, *args, **kwargs):
        user = request.user
        slug = request.data.get('slug', None)
        if not slug:
            return Response({'error': 'Lesson slug must be provided.'}, status=status.HTTP_400_BAD_REQUEST)

        if not Lesson.objects.filter(slug=slug).exists():
            return Response({'error': 'Lesson does not exist.'}, status=status.HTTP_400_BAD_REQUEST)

        if user.registered_lessons.filter(slug=slug).exists():
            lesson = Lesson.objects.get(slug=slug)
            lesson_serializer = LessonSerializer(lesson, context={'request': request}).data
            return Response(
                {'lesson_registered': True, 'lesson': lesson_serializer, },
                status=status.HTTP_200_OK)
        else:
            return Response({'lesson_registered': False})


class RegisterLesson(APIView):
    permission_classes = [IsAuthenticated, ]

    def post(self, request, *args, **kwargs):
        user = request.user
        slug = request.data.get('slug', None)
        code = request.data.get('code', None)

        if not slug or not code:
            return Response({'error': 'Code must be provided.'}, status=status.HTTP_400_BAD_REQUEST)

        lesson = Lesson.objects.get(slug=slug)
        activation_code = ActivationCode.objects.filter(lesson=lesson, code=code).first()
        if activation_code and not activation_code.is_used:
            user.registered_lessons.add(lesson)
            activation_code.is_used = True
            activation_code.save()
        else:
            return Response({'error': 'كود غير صالح'}, status=status.HTTP_400_BAD_REQUEST)

        lesson_serializer = LessonSerializer(lesson, context={'request': request}).data
        return Response({'lesson': lesson_serializer}, status=status.HTTP_200_OK)


class LessonList(APIView):
    permission_classes = (IsAuthenticated, IsSuperUser)
    pagination_class = CustomPagination

    def get(self, request, *args, **kwargs):
        queryset = Lesson.objects.all()
        search = self.request.query_params.get('search', None)
        if search:
            queryset = queryset.filter(Q(slug__icontains=search) | Q(name__icontains=search) | Q(id__icontains=search))

        data = [{"name": lesson.name, "id": lesson.id, "slug": lesson.slug} for lesson in queryset]

        return Response(data, status=status.HTTP_200_OK)


class ActivationCodeViewSet(viewsets.ModelViewSet):
    permission_classes = (IsAuthenticated, IsSuperUser)
    pagination_class = CustomPagination
    serializer_class = ActivationCodeSerializer

    def get_queryset(self):
        queryset = ActivationCode.objects.all()
        lesson = self.request.query_params.get('lesson', None)
        if lesson:
            queryset = queryset.filter(lesson__slug=lesson)
        return queryset


class GenerateCodes(APIView):
    permission_classes = (IsAuthenticated, IsSuperUser)

    def get(self, request, *args, **kwargs):
        codes_type = self.request.query_params.get('type', None)
        pk = self.request.query_params.get('pk', None)
        count = self.request.query_params.get('count', None)

        if not codes_type or not count:
            return Response({'error': 'Type and count must be provided.'}, status=status.HTTP_400_BAD_REQUEST)

        if codes_type == "lesson":
            for i in range(int(count)):
                ActivationCode.objects.create(lesson=Lesson.objects.get(pk=pk), for_lesson=True)
        elif codes_type == "unit":
            for i in range(int(count)):
                ActivationCode.objects.create(unit=Unit.objects.get(pk=pk), for_lesson=False)

        return Response({'codes_generated': True}, status=status.HTTP_200_OK)
