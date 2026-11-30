"""
IRCTC Railway Reservation - Main URL Configuration

This file is the entry point for ALL API routes.
Django reads this file to know where to send each request.
"""

from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    # Django Admin Panel - accessible at /admin/
    path('admin/', admin.site.urls),

    # API Routes - all API endpoints start with /api/
    path('api/auth/', include('accounts.urls')),   # Login, Register, Token refresh
    path('api/trains/', include('trains.urls')),   # Train search, schedules
    path('api/bookings/', include('bookings.urls')), # Ticket booking, PNR
]

# Serve media files during development (profile pictures, etc.)
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

