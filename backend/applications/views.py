from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.parsers import JSONParser, FormParser, MultiPartParser
from rest_framework.response import Response
from .models import Application
from .serializers import ApplicationSerializer, ApplicationStatusSerializer
from jobs.models import Job

class IsApplicantOrEmployer(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return obj.applicant == request.user or obj.job.created_by == request.user
        if view.action == "partial_update":
            return obj.job.created_by == request.user
        return obj.applicant == request.user

class ApplicationViewSet(viewsets.ModelViewSet):
    queryset = Application.objects.select_related("applicant", "job").all().order_by("-applied_at")
    permission_classes = [permissions.IsAuthenticated, IsApplicantOrEmployer]
    serializer_class = ApplicationSerializer
    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def get_serializer_class(self):
        if self.action == "partial_update":
            return ApplicationStatusSerializer
        return ApplicationSerializer

    def perform_create(self, serializer):
        serializer.save(applicant=self.request.user)

    def get_queryset(self):
        user = self.request.user
        if user.role == "employer":
            return self.queryset.filter(job__created_by=user)
        return self.queryset.filter(applicant=user)

    @action(detail=False, methods=["get"], permission_classes=[permissions.IsAuthenticated])
    def mine(self, request):
        serializer = self.get_serializer(self.get_queryset(), many=True)
        return Response(serializer.data)
