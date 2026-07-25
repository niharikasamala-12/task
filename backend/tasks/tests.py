"""
Basic Django REST Framework tests covering registration, login, and task CRUD.
Run with: python manage.py test
"""
from django.contrib.auth.models import User
from rest_framework.test import APITestCase
from rest_framework import status
from .models import Task


class AuthTests(APITestCase):
    def test_register_and_login(self):
        # Register
        resp = self.client.post('/api/auth/register/', {
            'username': 'alice',
            'email': 'alice@example.com',
            'password': 'StrongPass123',
            'password2': 'StrongPass123',
        })
        self.assertEqual(resp.status_code, status.HTTP_201_CREATED)

        # Login
        resp = self.client.post('/api/auth/login/', {
            'username': 'alice',
            'password': 'StrongPass123',
        })
        self.assertEqual(resp.status_code, status.HTTP_200_OK)
        self.assertIn('access', resp.data)
        self.assertIn('refresh', resp.data)

    def test_register_password_mismatch(self):
        resp = self.client.post('/api/auth/register/', {
            'username': 'bob',
            'email': 'bob@example.com',
            'password': 'StrongPass123',
            'password2': 'Different123',
        })
        self.assertEqual(resp.status_code, status.HTTP_400_BAD_REQUEST)


class TaskTests(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user(username='carol', password='StrongPass123')
        resp = self.client.post('/api/auth/login/', {
            'username': 'carol', 'password': 'StrongPass123',
        })
        self.token = resp.data['access']
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {self.token}')

    def test_create_and_list_task(self):
        resp = self.client.post('/api/tasks/', {
            'title': 'Write tests',
            'description': 'Cover the API',
            'priority': 'HIGH',
            'status': 'TODO',
            'due_date': '2026-08-01',
        })
        self.assertEqual(resp.status_code, status.HTTP_201_CREATED)

        resp = self.client.get('/api/tasks/')
        self.assertEqual(resp.status_code, status.HTTP_200_OK)
        self.assertEqual(len(resp.data), 1)

    def test_task_isolated_per_user(self):
        other = User.objects.create_user(username='dave', password='StrongPass123')
        Task.objects.create(owner=other, title='Not mine')
        resp = self.client.get('/api/tasks/')
        self.assertEqual(len(resp.data), 0)

    def test_update_and_delete_task(self):
        task = Task.objects.create(owner=self.user, title='Old title')
        resp = self.client.patch(f'/api/tasks/{task.id}/', {'title': 'New title'})
        self.assertEqual(resp.status_code, status.HTTP_200_OK)
        self.assertEqual(resp.data['title'], 'New title')

        resp = self.client.delete(f'/api/tasks/{task.id}/')
        self.assertEqual(resp.status_code, status.HTTP_204_NO_CONTENT)
        self.assertEqual(Task.objects.count(), 0)

    def test_stats_endpoint(self):
        Task.objects.create(owner=self.user, title='A', status='TODO', priority='LOW')
        Task.objects.create(owner=self.user, title='B', status='DONE', priority='HIGH')
        resp = self.client.get('/api/tasks/stats/')
        self.assertEqual(resp.status_code, status.HTTP_200_OK)
        self.assertEqual(resp.data['total'], 2)
        self.assertEqual(resp.data['todo'], 1)
        self.assertEqual(resp.data['done'], 1)

    def test_search_and_filter(self):
        Task.objects.create(owner=self.user, title='Buy milk', status='TODO', priority='LOW')
        Task.objects.create(owner=self.user, title='Fix bug', status='IN_PROGRESS', priority='HIGH')

        resp = self.client.get('/api/tasks/?search=milk')
        self.assertEqual(len(resp.data), 1)

        resp = self.client.get('/api/tasks/?status=IN_PROGRESS')
        self.assertEqual(len(resp.data), 1)
        self.assertEqual(resp.data[0]['title'], 'Fix bug')
