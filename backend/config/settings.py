"""
IRCTC Railway Reservation - Django Settings
"""

import os
from pathlib import Path
from decouple import config
from datetime import timedelta

# --------------------------------------------------
# Base Directory
# --------------------------------------------------
# BASE_DIR points to the 'backend/' folder.
BASE_DIR = Path(__file__).resolve().parent.parent


# --------------------------------------------------
# Security Settings
# --------------------------------------------------
# SECRET_KEY is loaded from .env file (never hardcoded)
SECRET_KEY = config('SECRET_KEY')

# DEBUG=True in development. Must be False in production.
DEBUG = config('DEBUG', default=False, cast=bool)

# Which hostnames Django will serve. Loaded from .env.
ALLOWED_HOSTS = config('ALLOWED_HOSTS', default='localhost,127.0.0.1').split(',')


# --------------------------------------------------
# Installed Applications
# --------------------------------------------------
INSTALLED_APPS = [
    # Django built-in apps
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',

    # Third-party packages
    'rest_framework',               # Django REST Framework (DRF)
    'rest_framework_simplejwt',     # JWT Authentication
    'corsheaders',                  # CORS - allows React frontend to call Django

    # Our custom apps
    'accounts',   # User registration, login, profiles
    'trains',     # Train data, schedules, seat classes
    'bookings',   # Ticket bookings and PNR management
]


# --------------------------------------------------
# Middleware
# --------------------------------------------------
# IMPORTANT: CorsMiddleware must be FIRST in the list!
MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',  # Must be first!
    'django.middleware.security.SecurityMiddleware',
    'whitenoise.middleware.WhiteNoiseMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]


# --------------------------------------------------
# URL Configuration
# --------------------------------------------------
ROOT_URLCONF = 'config.urls'


# --------------------------------------------------
# Templates
# --------------------------------------------------
TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.debug',
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]


# --------------------------------------------------
# WSGI Application
# --------------------------------------------------
WSGI_APPLICATION = 'config.wsgi.application'


# --------------------------------------------------
# Database - MySQL
# --------------------------------------------------
# All values come from the .env file - no passwords hardcoded here!
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.mysql',   # Use MySQL driver
        'NAME': config('DB_NAME', default='irctc_db'),
        'USER': config('DB_USER', default='root'),
        'PASSWORD': config('DB_PASSWORD'),
        'HOST': config('DB_HOST', default='localhost'),
        'PORT': config('DB_PORT', default='3306'),
        'OPTIONS': {
            'charset': 'utf8mb4',  # Supports all Unicode characters
        },
    }
}


# --------------------------------------------------
# Password Validation
# --------------------------------------------------
AUTH_PASSWORD_VALIDATORS = [
    {'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator'},
    {'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator'},
    {'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator'},
    {'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator'},
]


# --------------------------------------------------
# Internationalization
# --------------------------------------------------
LANGUAGE_CODE = 'en-us'
TIME_ZONE = 'Asia/Kolkata'   # IST timezone for railway schedules
USE_I18N = True
USE_TZ = True


# --------------------------------------------------
# Static & Media Files
# --------------------------------------------------
STATIC_URL = '/static/'
STATIC_ROOT = BASE_DIR / 'staticfiles'

MEDIA_URL = '/media/'
MEDIA_ROOT = BASE_DIR / 'media'


# --------------------------------------------------
# Default Primary Key
# --------------------------------------------------
DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'


# --------------------------------------------------
# Django REST Framework Configuration
# --------------------------------------------------
REST_FRAMEWORK = {
    # All endpoints require authentication by default
    'DEFAULT_AUTHENTICATION_CLASSES': [
        'rest_framework_simplejwt.authentication.JWTAuthentication',
    ],
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.IsAuthenticated',
    ],
    # Pagination - return 10 items per page by default
    'DEFAULT_PAGINATION_CLASS': 'rest_framework.pagination.PageNumberPagination',
    'PAGE_SIZE': 10,
}


# --------------------------------------------------
# JWT (JSON Web Token) Configuration
# --------------------------------------------------
SIMPLE_JWT = {
    'ACCESS_TOKEN_LIFETIME': timedelta(minutes=60),    # Access token expires in 60 minutes
    'REFRESH_TOKEN_LIFETIME': timedelta(days=7),       # Refresh token lasts 7 days
    'ROTATE_REFRESH_TOKENS': True,                     # Issue new refresh token on each refresh
    'BLACKLIST_AFTER_ROTATION': False,
    'AUTH_HEADER_TYPES': ('Bearer',),                  # Authorization: Bearer <token>
}


# --------------------------------------------------
# CORS Configuration
# --------------------------------------------------
# Loads from .env: CORS_ALLOWED_ORIGINS=http://localhost:5173
_cors_origins = config('CORS_ALLOWED_ORIGINS', default='http://localhost:5173')
CORS_ALLOWED_ORIGINS = [origin.strip() for origin in _cors_origins.split(',')]

# Allow cookies/credentials to be sent with cross-origin requests
CORS_ALLOW_CREDENTIALS = True

