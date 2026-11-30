"""
Accounts App - URL Routes

Maps URL paths to view functions.
All these URLs are prefixed with /api/auth/ (set in config/urls.py).
"""

from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from . import views

urlpatterns = [
    # POST /api/auth/register/   -> Create new account
    path('register/', views.RegisterView.as_view(), name='auth-register'),

    # POST /api/auth/login/      -> Login and get JWT tokens
    path('login/', views.LoginView.as_view(), name='auth-login'),

    # POST /api/auth/logout/     -> Invalidate refresh token
    path('logout/', views.LogoutView.as_view(), name='auth-logout'),

    # POST /api/auth/token/refresh/ -> Get new access token using refresh token
    path('token/refresh/', TokenRefreshView.as_view(), name='token-refresh'),

    # GET/PUT /api/auth/profile/ -> View or update user profile
    path('profile/', views.UserProfileView.as_view(), name='user-profile'),
]

