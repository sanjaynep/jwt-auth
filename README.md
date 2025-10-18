```markdown
# jwt-auth (Django REST Framework)

A JWT-based authentication API implemented with Django + Django REST Framework (DRF).  
Features included and tested with Postman:

- User registration
- Login (JWT token issuance with djangorestframework-simplejwt)
- Forgot / Reset password via email (time-limited token)
- Change password (authenticated)
- Protected routes via JWT authentication
- Postman-tested API endpoints (instructions & environment included)

---

## Table of Contents

- [Features](#features)
- [Prerequisites](#prerequisites)
- [Environment variables (.env)](#environment-variables-env)
- [Install & Run (Django)](#install--run-django)
- [Django settings (required snippets)](#django-settings-required-snippets)
- [Authentication Flow](#authentication-flow)
- [API Endpoints (tested by Postman)](#api-endpoints-tested-by-postman)
- [Postman testing guide](#postman-testing-guide)
- [Example curl requests](#example-curl-requests)
- [Security notes](#security-notes)
- [Troubleshooting](#troubleshooting)
- [Next steps / Improvements](#next-steps--improvements)
- [License](#license)

---

## Features

- JWT access tokens (access + refresh tokens via simplejwt)
- Password hashing (Django's built-in PBKDF2 / Argon2 if configured)
- Password reset token via email (single-use, time-limited)
- Authenticated change password endpoint
- Clear JSON API responses suitable for frontend / mobile clients

---

## Prerequisites

- Python 3.8+
- pip
- Virtualenv (recommended)
- Database (SQLite for quick setup, PostgreSQL/MySQL for production)
- SMTP credentials for sending emails (or use console backend in dev)
- Postman for frontend/API testing

---

## Environment variables (.env)

Create a `.env` file at the project root (or update settings accordingly). Example variables used by this project:

- DJANGO_SECRET_KEY=your_secret_key_here
- DEBUG=True
- ALLOWED_HOSTS=localhost,127.0.0.1
- DATABASE_URL=sqlite:///db.sqlite3  # or postgres://user:pass@host:port/dbname
- EMAIL_HOST=smtp.example.com
- EMAIL_PORT=587
- EMAIL_HOST_USER=smtp-user
- EMAIL_HOST_PASSWORD=smtp-password
- EMAIL_USE_TLS=True
- DEFAULT_FROM_EMAIL="noreply@example.com"
- SIMPLE_JWT_ACCESS_LIFETIME=15m
- SIMPLE_JWT_REFRESH_LIFETIME=7d

This repo may use django-environ or python-dotenv to load `.env`. Adjust variable names to match your settings.

---

## Install & Run (Django)

1. Clone
   - git clone https://github.com/sanjaynep/jwt-auth.git
   - cd jwt-auth

2. Create virtualenv and install
   - python -m venv .venv
   - source .venv/bin/activate  (Windows: .venv\Scripts\activate)
   - pip install --upgrade pip
   - pip install -r requirements.txt

   If there is no requirements file, install these packages:
   - pip install django djangorestframework djangorestframework-simplejwt django-environ django-cors-headers

3. Configure environment
   - cp .env.example .env (if provided) and fill values
   - Alternatively set env vars directly

4. Database setup
   - python manage.py makemigrations
   - python manage.py migrate
   - python manage.py createsuperuser  # optional for admin access

5. Run server (development)
   - python manage.py runserver
   - The server runs at http://127.0.0.1:8000 by default

---

## Django settings (required snippets)

Add to INSTALLED_APPS:
```python
INSTALLED_APPS = [
    # ...
    'rest_framework',
    'rest_framework_simplejwt',
    'corsheaders',
    'your_auth_app',  # replace with your auth app name
]
```

REST_FRAMEWORK auth settings:
```python
REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': (
        'rest_framework_simplejwt.authentication.JWTAuthentication',
    ),
    'DEFAULT_PERMISSION_CLASSES': (
        'rest_framework.permissions.IsAuthenticated',
    ),
}
```

Simple JWT example (in settings.py):
```python
from datetime import timedelta

SIMPLE_JWT = {
    'ACCESS_TOKEN_LIFETIME': timedelta(minutes=15),   # adjust as needed
    'REFRESH_TOKEN_LIFETIME': timedelta(days=7),
    'ROTATE_REFRESH_TOKENS': False,
    'BLACKLIST_AFTER_ROTATION': True,
    'AUTH_HEADER_TYPES': ('Bearer',),
}
```

Email (development vs production):
- Development (print emails to console):
```python
EMAIL_BACKEND = 'django.core.mail.backends.console.EmailBackend'
```
- Production (SMTP):
```python
EMAIL_BACKEND = 'django.core.mail.backends.smtp.EmailBackend'
EMAIL_HOST = env('EMAIL_HOST')
EMAIL_PORT = env('EMAIL_PORT')
EMAIL_HOST_USER = env('EMAIL_HOST_USER')
EMAIL_HOST_PASSWORD = env('EMAIL_HOST_PASSWORD')
EMAIL_USE_TLS = True
DEFAULT_FROM_EMAIL = env('DEFAULT_FROM_EMAIL')
```

Password reset token storage:
- Implementation options:
  - Use Django's default PasswordResetTokenGenerator with a link that your frontend reads and posts back.
  - Or use a time-limited signed token (e.g., TimestampSigner) or a DB-stored hashed token. Ensure tokens are single-use and expire.

---

## Authentication Flow

- Register: POST /api/auth/register/ → creates user and (optionally) returns access + refresh tokens.
- Login: POST /api/auth/login/ or POST /api/token/ (if using simplejwt's view) → returns access + refresh tokens.
- Use header Authorization: Bearer <access_token> for protected endpoints.
- Forgot password: POST /api/auth/forgot-password/ with email → server sends reset email with tokenized link.
- Reset password: POST /api/auth/reset-password/ with {token, password} → resets password.
- Change password: POST /api/auth/change-password/ (requires authentication) with {current_password, new_password}.

---

## API Endpoints (tested by Postman)

Adjust paths if your project uses different URLs or trailing slashes. Examples below assume API root `/api/auth/`.

1) Register
- URL: POST /api/auth/register/
- Body (JSON):
```json
{
  "name": "Alice",
  "email": "alice@example.com",
  "password": "S3curePass!"
}
```
- Success: 201 Created
- Response example:
```json
{
  "user": {
    "id": 1,
    "name": "Alice",
    "email": "alice@example.com"
  },
  "access": "<jwt-access-token>",
  "refresh": "<jwt-refresh-token>"
}
```

2) Login (SimpleJWT token obtain)
- URL: POST /api/token/
- Body:
```json
{
  "email": "alice@example.com",
  "password": "S3curePass!"
}
```
- Success (200):
```json
{
  "access": "<jwt-access-token>",
  "refresh": "<jwt-refresh-token>"
}
```

3) Refresh token
- URL: POST /api/token/refresh/
- Body:
```json
{ "refresh": "<jwt-refresh-token>" }
```

4) Protected profile route
- URL: GET /api/auth/profile/
- Header:
  Authorization: Bearer <access-token>
- Success (200): current user JSON

5) Forgot password (send reset email)
- URL: POST /api/auth/forgot-password/
- Body:
```json
{ "email": "alice@example.com" }
```
- Response (200):
```json
{ "message": "If a user with that email exists, a reset link has been sent." }
```
- Email contains a link with a token or a token string for the frontend.

6) Reset password (use token)
- URL: POST /api/auth/reset-password/
- Body:
```json
{
  "token": "<reset-token>",
  "password": "NewS3curePass!"
}
```
- Response (200): success message

7) Change password (authenticated)
- URL: POST /api/auth/change-password/
- Header:
  Authorization: Bearer <access-token>
- Body:
```json
{
  "current_password": "S3curePass!",
  "new_password": "NewS3curePass!"
}
```
- Response (200): password changed message

8) Logout / blacklist refresh token (optional)
- If you implement blacklist: POST /api/auth/logout/ to add refresh token to blacklist.

---

## Postman testing guide

1. Create a Postman environment with variables:
   - base_url: http://127.0.0.1:8000
   - email: alice@example.com
   - password: S3curePass!
   - accessToken:
   - refreshToken:
   - resetToken:

2. Requests to create/import:

- Register
  - POST {{base_url}}/api/auth/register/
  - Body JSON using {{email}} / {{password}}
  - In Tests tab you can save tokens:
    pm.environment.set("accessToken", pm.response.json().access);
    pm.environment.set("refreshToken", pm.response.json().refresh);

- Login (Token obtain)
  - POST {{base_url}}/api/token/
  - Save tokens to environment as above.

- Profile (protected)
  - GET {{base_url}}/api/auth/profile/
  - Authorization header: Bearer {{accessToken}}

- Forgot password
  - POST {{base_url}}/api/auth/forgot-password/
  - Body: { "email": "{{email}}" }
  - If using console email backend, check terminal for reset token. Copy it to resetToken env var.

- Reset password
  - POST {{base_url}}/api/auth/reset-password/
  - Body: { "token": "{{resetToken}}", "password": "NewS3curePass!" }

- Change password
  - POST {{base_url}}/api/auth/change-password/
  - Header: Authorization: Bearer {{accessToken}}
  - Body: { "current_password": "{{password}}", "new_password": "AnotherNewPass123!" }

3. Helpful Postman test snippet to store access token automatically (add to login response test):
```javascript
if (pm.response.code === 200) {
  const json = pm.response.json();
  if (json.access) pm.environment.set("accessToken", json.access);
  if (json.refresh) pm.environment.set("refreshToken", json.refresh);
}
```

4. If you use console email backend in dev, the reset token will be printed to terminal and is easy to copy into Postman.

---

## Example curl requests

Register:
curl -X POST http://127.0.0.1:8000/api/auth/register/ \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@example.com","password":"S3curePass!"}'

Login (SimpleJWT):
curl -X POST http://127.0.0.1:8000/api/token/ \
  -H "Content-Type: application/json" \
  -d '{"email":"alice@example.com","password":"S3curePass!"}'

Get profile:
curl -X GET http://127.0.0.1:8000/api/auth/profile/ \
  -H "Authorization: Bearer <access-token>"

Forgot password:
curl -X POST http://127.0.0.1:8000/api/auth/forgot-password/ \
  -H "Content-Type: application/json" \
  -d '{"email":"alice@example.com"}'

Reset password:
curl -X POST http://127.0.0.1:8000/api/auth/reset-password/ \
  -H "Content-Type: application/json" \
  -d '{"token":"<reset-token>","password":"NewS3curePass!"}'

Change password:
curl -X POST http://127.0.0.1:8000/api/auth/change-password/ \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <access-token>" \
  -d '{"current_password":"S3curePass!","new_password":"NewS3curePass!"}'

---

## Security notes

- Keep DJANGO_SECRET_KEY and JWT signing secrets private.
- Use short-lived access tokens and refresh tokens for longer sessions.
- Hash and never store plain reset tokens — use Django's token generators or store hashed tokens.
- Use HTTPS in production.
- Rate-limit auth endpoints (login, register, forgot-password).
- Use django-axes, django-ratelimit, or a reverse-proxy rate limit for brute-force protection.

---

## Troubleshooting

- Emails not appearing in dev: confirm EMAIL_BACKEND; use console backend to debug.
- Invalid token errors: check that SIMPLE_JWT signing settings are consistent in all running instances.
- Migrations failing: ensure correct DATABASE_URL and installed DB driver (psycopg2-binary for Postgres).
- 401 on protected endpoints: ensure Authorization header is `Bearer <access-token>`.

---

## Next steps / Improvements

- Add refresh token rotation + blacklist (simplejwt + blacklist app).
- Add account verification email (send activation link on register).
- Add tests for auth flows (DRF APITestCase).
- Harden password validation (django.contrib.auth.password_validation).
- Add 2FA (TOTP with django-otp or similar).

---

## License

This project doesn't include a license by default — add LICENSE as needed (MIT recommended for public projects).

```
