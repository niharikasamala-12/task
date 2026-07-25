"""
Task routes, mounted at /api/.

  GET    /api/tasks/            -> list (supports ?search=&status=&priority=)
  POST   /api/tasks/            -> create
  GET    /api/tasks/{id}/       -> retrieve
  PUT    /api/tasks/{id}/       -> update
  PATCH  /api/tasks/{id}/       -> partial update
  DELETE /api/tasks/{id}/       -> delete
  GET    /api/tasks/stats/      -> dashboard stats
"""
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import TaskViewSet, TaskStatsView

router = DefaultRouter()
router.register(r'tasks', TaskViewSet, basename='task')

urlpatterns = [
    # stats must be registered before the router's dynamic {pk} route is hit;
    # DRF routers place custom paths fine as long as they're distinct here.
    path('tasks/stats/', TaskStatsView.as_view(), name='task-stats'),
    path('', include(router.urls)),
]
