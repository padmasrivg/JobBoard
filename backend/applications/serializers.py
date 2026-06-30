from rest_framework import serializers
from .models import Application
from jobs.serializers import JobSerializer

class ApplicationSerializer(serializers.ModelSerializer):
    applicant = serializers.ReadOnlyField(source="applicant.email")
    job_detail = JobSerializer(source="job", read_only=True)

    class Meta:
        model = Application
        fields = ["id", "applicant", "job", "job_detail", "resume", "status", "applied_at"]
        read_only_fields = ["status", "applied_at", "applicant"]

class ApplicationStatusSerializer(serializers.ModelSerializer):
    class Meta:
        model = Application
        fields = ["status"]
