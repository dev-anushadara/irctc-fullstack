"""
Bookings App - URL Routes

All prefixed with /api/bookings/ (set in config/urls.py).
"""

from django.urls import path
from . import views

urlpatterns = [
    # GET  /api/bookings/                        -> My bookings list
    path('', views.MyBookingsView.as_view(), name='my-bookings'),

    # POST /api/bookings/create/                 -> Create a new booking
    path('create/', views.CreateBookingView.as_view(), name='booking-create'),

    # GET  /api/bookings/pnr-status/?pnr=...     -> Public PNR check
    path('pnr-status/', views.PNRStatusView.as_view(), name='pnr-status'),

    # GET  /api/bookings/<pnr>/                  -> Booking detail
    path('<str:pnr_number>/', views.BookingDetailView.as_view(), name='booking-detail'),

    # POST /api/bookings/<pnr>/cancel/           -> Cancel booking
    path('<str:pnr_number>/cancel/', views.CancelBookingView.as_view(), name='booking-cancel'),
]
