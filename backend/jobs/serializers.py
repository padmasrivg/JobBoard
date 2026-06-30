from rest_framework import serializers
from .models import Job

class JobSerializer(serializers.ModelSerializer):
    created_by = serializers.ReadOnlyField(source="created_by.email")

    class Meta:
        model = Job
        fields = [
            "id",
            "title",
            "description",
            "company",
            "location",
            "salary",
            "job_type",
            "created_by",
            "created_at",
        ]
