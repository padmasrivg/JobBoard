from rest_framework import viewsets, permissions, filters
from rest_framework.exceptions import PermissionDenied
from .models import Job
from .serializers import JobSerializer

class IsOwnerOrReadOnly(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        return obj.created_by == request.user

class JobViewSet(viewsets.ModelViewSet):
    serializer_class = JobSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly, IsOwnerOrReadOnly]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ["title", "company", "location", "job_type"]
    ordering_fields = ["created_at", "location", "job_type"]

    def get_queryset(self):
        queryset = Job.objects.all().order_by("-created_at")
        location = self.request.query_params.get("location")
        job_type = self.request.query_params.get("job_type")
        mine = self.request.query_params.get("mine")
        if mine == "true" and self.request.user.is_authenticated:
            queryset = queryset.filter(created_by=self.request.user)
        if location:
            queryset = queryset.filter(location__icontains=location)
        if job_type:
            queryset = queryset.filter(job_type=job_type)
        return queryset

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)

    def update(self, request, *args, **kwargs):
        job = self.get_object()
        if job.created_by != request.user:
            raise PermissionDenied("You do not have permission to edit this job.")
        return super().update(request, *args, **kwargs)

    def destroy(self, request, *args, **kwargs):
        job = self.get_object()
        if job.created_by != request.user:
            raise PermissionDenied("You do not have permission to delete this job.")
        return super().destroy(request, *args, **kwargs)
