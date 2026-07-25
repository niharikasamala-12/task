# Task Management Application

A full-stack task manager with JWT authentication, a dashboard with task
statistics, and full CRUD for tasks with search/filtering.

- **Backend:** Python, Django, Django REST Framework, SQLite, SimpleJWT
- **Frontend:** React, TypeScript, RxJS, Axios, React Router
- **Testing:** Jest (unit) + Playwright (end-to-end)

## Project Structure

```
project/
├── backend/
│   ├── manage.py
│   ├── requirements.txt
│   ├── taskmanager/          # Django project (settings, urls, wsgi/asgi)
│   └── tasks/                # Django app: models, serializers, views, tests
│       ├── models.py
│       ├── serializers.py
│       ├── views.py
│       ├── urls.py           # /api/tasks/...
│       ├── auth_urls.py      # /api/auth/...
│       ├── admin.py
│       ├── tests.py
│       └── migrations/
└── frontend/
    ├── package.json
    ├── tsconfig.json
    ├── playwright.config.ts
    ├── public/index.html
    ├── e2e/                  # Playwright end-to-end tests
    └── src/
        ├── api/              # Axios instance + auth/task API services
        ├── components/
        │   ├── Auth/         # LoginForm, RegisterForm
        │   ├── Dashboard/    # StatsCard, DashboardStats
        │   ├── Tasks/        # TaskForm, TaskItem, TaskList, TaskFilters
        │   └── Common/       # Navbar, PrivateRoute, NotificationToast
        ├── context/          # AuthContext
        ├── hooks/            # useAuth, useTasks
        ├── services/         # RxJS search debouncing + notifications
        ├── pages/            # LoginPage, RegisterPage, DashboardPage, TasksPage
        ├── types/            # Shared TypeScript types
        ├── __tests__/        # Jest unit tests
        ├── App.tsx / index.tsx
        └── App.css / index.css
```

## 1. Backend Setup (Django)

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate

pip install -r requirements.txt

python manage.py makemigrations
python manage.py migrate

# Optional: create an admin user to browse data at /admin/
python manage.py createsuperuser

python manage.py runserver
```

The API will be available at **http://localhost:8000/api/**.

Run backend tests:

```bash
python manage.py test
```

### Key API Endpoints

| Method | Endpoint                | Description                              | Auth required |
|--------|--------------------------|-------------------------------------------|----------------|
| POST   | `/api/auth/register/`   | Create a new user                          | No             |
| POST   | `/api/auth/login/`      | Log in, returns `access` + `refresh` JWT    | No             |
| POST   | `/api/auth/refresh/`    | Refresh an expired access token             | No             |
| GET    | `/api/auth/me/`         | Get the current logged-in user             | Yes            |
| GET    | `/api/tasks/`           | List tasks (supports `?search=&status=&priority=`) | Yes  |
| POST   | `/api/tasks/`           | Create a task                              | Yes            |
| GET    | `/api/tasks/{id}/`      | Retrieve a single task                     | Yes            |
| PUT/PATCH | `/api/tasks/{id}/`   | Update a task                               | Yes            |
| DELETE | `/api/tasks/{id}/`      | Delete a task                              | Yes            |
| GET    | `/api/tasks/stats/`     | Aggregated counts for the dashboard         | Yes            |

Send the JWT as a header on authenticated requests:
`Authorization: Bearer <access_token>`

## 2. Frontend Setup (React)

```bash
cd frontend
npm install
cp .env.example .env    # adjust REACT_APP_API_URL if needed
npm start
```

The app runs at **http://localhost:3000** and expects the backend at
`http://localhost:8000/api` by default (see `.env`).

### Run Jest unit tests

```bash
npm test
```

This runs component tests (`TaskItem`, `TaskForm`, `LoginForm`), the RxJS
search-debounce test, and the `taskApi` service tests.

### Run Playwright end-to-end tests

Playwright drives a real browser against the running app, so start both
servers first:

```bash
# terminal 1
cd backend && python manage.py runserver

# terminal 2
cd frontend && npm start

# terminal 3 - install browsers once, then run the tests
cd frontend
npx playwright install
npm run test:e2e
```

Covered flows: registration + login, creating a task, editing a task, and
deleting a task.

## Notable Implementation Details

- **JWT auth**: `djangorestframework-simplejwt` issues short-lived access
  tokens (1 hour) and longer-lived refresh tokens (7 days). The Axios client
  (`src/api/axiosClient.ts`) automatically attaches the access token to every
  request and retries once with a refreshed token on a 401 response.
- **RxJS search debouncing**: `src/services/searchService.ts` exposes a
  `Subject` that the search input pushes keystrokes into; `search$` pipes
  that through `debounceTime(300)` and `distinctUntilChanged()` so the API
  is only called once typing pauses.
- **RxJS notifications**: `src/services/notificationService.ts` is a small
  pub/sub stream used to show toast messages (success/error/info) from
  anywhere in the app (login, task create/update/delete, etc.).
- **Per-user data isolation**: every Task belongs to an `owner`; the
  `TaskViewSet` always scopes queries to `request.user`, so users only ever
  see their own tasks.
- **Dashboard stats**: `/api/tasks/stats/` aggregates counts by status and
  priority directly in the database using Django's `Count`.

## Troubleshooting

- **CORS errors in the browser console**: confirm the frontend origin
  (`http://localhost:3000`) is listed in `CORS_ALLOWED_ORIGINS` in
  `backend/taskmanager/settings.py`.
- **401 errors immediately after login**: check that your system clock is
  correct — JWT validation is time-sensitive.
- **Playwright tests can't find the page**: make sure both `npm start` and
  `python manage.py runserver` are running before `npm run test:e2e`.
