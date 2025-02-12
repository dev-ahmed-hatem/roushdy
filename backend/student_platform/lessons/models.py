from django.db import models
from django.utils.text import slugify

import random
import string


class Unit(models.Model):
    GRADE_OPTIONS = [
        (1, "الصف الأول"),
        (2, "الصف الثاني"),
        (3, "الصف الثالث"),
    ]

    name = models.CharField(max_length=100)
    grade = models.IntegerField(choices=GRADE_OPTIONS)

    def __str__(self):
        return f"{self.name} - {self.get_grade_display()}"


class Lesson(models.Model):
    name = models.CharField(max_length=100)
    unit = models.ForeignKey(Unit, on_delete=models.CASCADE)
    description = models.TextField(null=True, blank=True)
    link = models.URLField(max_length=500)
    slug = models.SlugField(max_length=100, unique=True, allow_unicode=True)

    def save(self, *args, **kwargs):
        if not self.slug:
            slugify(self.name)

        super(Lesson, self).save(*args, **kwargs)

    def __str__(self):
        return f"{self.name} - {self.unit}"


class Appendix(models.Model):
    content = models.TextField()
    link = models.URLField(max_length=500, null=True, blank=True)
    lesson = models.ForeignKey(Lesson, on_delete=models.CASCADE)

    def __str__(self):
        return f"Appendix:{self.id} - {self.lesson}"


class ActivationCode(models.Model):
    code = models.CharField(max_length=100, null=True, blank=True, unique=True)
    for_lesson = models.BooleanField(default=True)
    lesson = models.ForeignKey(Lesson, on_delete=models.CASCADE, null=True, blank=True)
    unit = models.ForeignKey(Unit, on_delete=models.CASCADE, null=True, blank=True)
    is_used = models.BooleanField(default=False)

    def __str__(self):
        if self.for_lesson:
            return f"{self.code} --> {self.lesson}"
        else:
            return f"{self.code} --> {self.unit}"

    @staticmethod
    def generate_random_code():
        while True:
            random_code = ''.join(random.choices(string.ascii_uppercase + string.digits, k=6))

            if not ActivationCode.objects.filter(code__contains=random_code).exists():
                return random_code

    def save(self, *args, **kwargs):
        if not self.code:
            random_code = ActivationCode.generate_random_code()
            if self.for_lesson and self.lesson:
                self.code = f"L-{self.lesson.id}-{random_code}"
            elif not self.for_lesson and self.unit:
                self.code = f"U-{self.unit.id}-{random_code}"
        super().save(*args, **kwargs)
