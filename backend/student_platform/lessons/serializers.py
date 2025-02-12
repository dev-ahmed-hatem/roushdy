from rest_framework import serializers

from lessons.models import Lesson, Appendix, Unit, ActivationCode


class UnitSerializer(serializers.ModelSerializer):
    class Meta:
        model = Unit
        fields = '__all__'


class AppendixSerializer(serializers.ModelSerializer):
    class Meta:
        model = Appendix
        fields = ['content', 'link']


class LessonSerializer(serializers.ModelSerializer):
    # unit = UnitSerializer(read_only=True)
    appendix_set = AppendixSerializer(many=True)

    class Meta:
        model = Lesson
        fields = '__all__'


class ActivationCodeSerializer(serializers.ModelSerializer):
    lesson = serializers.SerializerMethodField()
    unit = serializers.SerializerMethodField()
    url = serializers.HyperlinkedIdentityField(view_name='activation-code-detail')


    class Meta:
        model = ActivationCode
        fields = '__all__'

    def get_lesson(self, obj):
        if obj.lesson:
            return obj.lesson.name

    def get_unit(self, obj):
        if obj.unit:
            return obj.unit.name
