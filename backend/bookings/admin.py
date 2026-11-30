"""
Bookings App - Admin Configuration
"""

from django.contrib import admin
from .models import Booking, Passenger


class PassengerInline(admin.TabularInline):
    model = Passenger
    extra = 0
    readonly_fields = ['seat_number', 'coach_number', 'passenger_status']


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = [
        'pnr_number', 'user', 'train', 'from_station',
        'to_station', 'journey_date', 'status', 'total_fare', 'booked_at'
    ]
    list_filter = ['status', 'quota', 'journey_date']
    search_fields = ['pnr_number', 'user__username', 'train__train_number']
    readonly_fields = ['pnr_number', 'booked_at']
    inlines = [PassengerInline]


@admin.register(Passenger)
class PassengerAdmin(admin.ModelAdmin):
    list_display = ['name', 'age', 'gender', 'booking', 'passenger_status', 'seat_number']
    search_fields = ['name', 'booking__pnr_number']

