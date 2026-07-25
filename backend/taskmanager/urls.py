"""
Root URL configuration.
Routes:
  /admin/                -> Django admin
  /api/auth/...          -> registration, login (JWT), refresh
  /api/tasks/...         -> Task CRUD + stats
"""
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/', include('tasks.auth_urls')),
    path('api/', include('tasks.urls')),
]
