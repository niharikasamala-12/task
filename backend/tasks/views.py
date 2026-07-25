"""
API views.

- RegisterView: public endpoint to create a new user.
- MeView: returns the currently authenticated user.
- TaskViewSet: full CRUD for tasks, scoped to the logged-in user, with
  search (?search=) and filtering (?status=&priority=) support.
- TaskStatsView: aggregated counts for the dashboard.
"""
from rest_framework import generics, viewsets, permissions, status as http_status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.contrib.auth.models import User
from django.db.models import Q, Count

from .models import Task
from .serializers import RegisterSerializer, UserSerializer, TaskSerializer


class RegisterView(generics.CreateAPIView):
    """POST /api/auth/register/ - create a new account. Open to anyone."""
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]


class MeView(APIView):
    """GET /api/auth/me/ - returns the logged-in user's basic info."""
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        return Response(UserSerializer(request.user).data)


class TaskViewSet(viewsets.ModelViewSet):
    """
    Provides list / retrieve / create / update / partial_update / destroy
    for Task objects, restricted to the current user's own tasks.

    Query params supported on list:
      ?search=text      -> matches title or description
      ?status=TODO       -> exact match on status
      ?priority=HIGH      -> exact match on priority
    """
    serializer_class = TaskSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        queryset = Task.objects.filter(owner=self.request.user)

        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) | Q(description__icontains=search)
            )

        status_param = self.request.query_params.get('status')
        if status_param:
            queryset = queryset.filter(status=status_param)

        priority_param = self.request.query_params.get('priority')
        if priority_param:
            queryset = queryset.filter(priority=priority_param)

        return queryset

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)


class TaskStatsView(APIView):
    """GET /api/tasks/stats/ - counts used to populate the dashboard."""
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        tasks = Task.objects.filter(owner=request.user)
        by_status = dict(
            tasks.values_list('status').annotate(count=Count('id')).values_list('status', 'count')
        )
        by_priority = dict(
            tasks.values_list('priority').annotate(count=Count('id')).values_list('priority', 'count')
        )
        data = {
            'total': tasks.count(),
            'todo': by_status.get('TODO', 0),
            'in_progress': by_status.get('IN_PROGRESS', 0),
            'done': by_status.get('DONE', 0),
            'low_priority': by_priority.get('LOW', 0),
            'medium_priority': by_priority.get('MEDIUM', 0),
            'high_priority': by_priority.get('HIGH', 0),
        }
        return Response(data, status=http_status.HTTP_200_OK)
