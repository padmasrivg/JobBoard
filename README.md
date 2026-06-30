# Job Board Platform

A professional full stack job board platform built with Django, Django REST Framework, and React Vite.

## Setup

### Backend

1. Create a Python 3.11+ virtual environment
2. Install backend dependencies: `pip install -r backend/requirements.txt`
3. Copy `backend/.env.example` to `backend/.env` and update values
4. For local development without PostgreSQL, keep `USE_SQLITE=True`
5. Run migrations: `python backend/manage.py migrate`
6. Start backend: `python backend/manage.py runserver`

### Frontend

1. Install frontend deps: `npm install --prefix frontend`
2. Start frontend: `npm run dev --prefix frontend`

### Notes

- API base URL is configured in `frontend/.env`
- Use JWT tokens for authentication via login/register
- If you want to use PostgreSQL, set `USE_SQLITE=False` and configure the database values in `backend/.env`

## Deployment & API testing

Quick production checklist and API testing helpers.

Run migrations and collect static files:

```bash
python backend/manage.py migrate
python backend/manage.py collectstatic --noinput
```

Start backend (systemd/gunicorn recommended in production):

```bash
# Development
python backend/manage.py runserver

# Production (example)
gunicorn config.wsgi:application --bind 127.0.0.1:8000 --workers 3
```

API testing: a Postman collection is included at `scripts/postman_collection.json` with examples for `register`, `login`, `profile`, `jobs`, and `applications` (multipart upload).

Curl examples:

```bash
# Register
curl -X POST http://127.0.0.1:8000/api/users/register/ -H 'Content-Type: application/json' -d '{"full_name":"Jane Doe","email":"jane@example.com","password":"Secret123","role":"job_seeker"}'

# Login
curl -X POST http://127.0.0.1:8000/api/users/login/ -H 'Content-Type: application/json' -d '{"email":"jane@example.com","password":"Secret123"}'

# Apply with resume (replace ACCESS_TOKEN and JOB_ID)
curl -X POST http://127.0.0.1:8000/api/applications/ -H "Authorization: Bearer ACCESS_TOKEN" -F "job=JOB_ID" -F "resume=@/path/to/resume.pdf"
Docker (local development)

Ensure `backend/.env` is configured (or use the provided `.env.example`). Then run:

```bash
# Build images and start containers
docker-compose up --build

# Run in background
docker-compose up -d --build

# Stop
docker-compose down
```

Access the frontend at `http://localhost:5173` and the backend API at `http://localhost:8000/api/`.
```

## Project Structure

- `backend/` - Django API project
- `frontend/` - React Vite frontend
