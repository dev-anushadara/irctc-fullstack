"""
Bookings App - Models

Defines database tables for:
  - Booking  : A ticket booking (parent record)
  - Passenger : Each passenger in the booking
"""

import uuid
from django.db import models
from django.contrib.auth.models import User
from trains.models import Train, Station, SeatClass


def generate_pnr():
    """Generate a unique 10-digit PNR number."""
    return str(uuid.uuid4().int)[:10].upper()


class Booking(models.Model):
    """
    Represents a single ticket booking.
    One booking can have multiple passengers.
    
    Status flow: PENDING -> CONFIRMED -> CANCELLED
                                     -> WAITLISTED
    """

    BOOKING_STATUS = [
        ('PENDING', 'Pending'),
        ('CONFIRMED', 'Confirmed'),
        ('WAITLISTED', 'Waitlisted'),
        ('CANCELLED', 'Cancelled'),
    ]

    QUOTA_TYPES = [
        ('GN', 'General'),
        ('LD', 'Ladies'),
        ('PH', 'Physically Handicapped'),
        ('SR', 'Senior Citizen'),
        ('TQ', 'Tatkal'),
    ]

    # PNR - unique booking reference number (like "1234567890")
    pnr_number = models.CharField(max_length=15, unique=True, default=generate_pnr)

    # Who made this booking
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='bookings')

    # Which train, from where, to where
    train = models.ForeignKey(Train, on_delete=models.PROTECT)
    from_station = models.ForeignKey(
        Station, on_delete=models.PROTECT, related_name='bookings_from'
    )
    to_station = models.ForeignKey(
        Station, on_delete=models.PROTECT, related_name='bookings_to'
    )

    # Which class (Sleeper, 3AC, etc.)
    seat_class = models.ForeignKey(SeatClass, on_delete=models.PROTECT)

    # Travel date
    journey_date = models.DateField()

    # Booking status
    status = models.CharField(max_length=15, choices=BOOKING_STATUS, default='PENDING')

    # Quota (General, Tatkal, etc.)
    quota = models.CharField(max_length=5, choices=QUOTA_TYPES, default='GN')

    # Fare details
    total_fare = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    convenience_fee = models.DecimalField(max_digits=8, decimal_places=2, default=0)

    # Timestamps
    booked_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"PNR: {self.pnr_number} | {self.train.train_number} | {self.user.username}"

    class Meta:
        db_table = 'bookings'
        ordering = ['-booked_at']


class Passenger(models.Model):
    """
    Each passenger in a booking.
    One Booking can have 1-6 passengers (IRCTC limit).
    """

    GENDER_CHOICES = [
        ('M', 'Male'),
        ('F', 'Female'),
        ('O', 'Other'),
    ]

    BERTH_PREFERENCES = [
        ('LB', 'Lower Berth'),
        ('MB', 'Middle Berth'),
        ('UB', 'Upper Berth'),
        ('SL', 'Side Lower'),
        ('SU', 'Side Upper'),
        ('WS', 'Window Seat'),
        ('ANY', 'No Preference'),
    ]

    booking = models.ForeignKey(Booking, on_delete=models.CASCADE, related_name='passengers')

    name = models.CharField(max_length=100)
    age = models.PositiveIntegerField()
    gender = models.CharField(max_length=1, choices=GENDER_CHOICES)
    berth_preference = models.CharField(max_length=5, choices=BERTH_PREFERENCES, default='ANY')

    # Assigned seat (filled after confirmation)
    seat_number = models.CharField(max_length=10, blank=True, null=True)
    coach_number = models.CharField(max_length=10, blank=True, null=True)

    # Booking status for this individual passenger
    passenger_status = models.CharField(max_length=20, default='CNF')  # CNF, WL/1, RAC/1

    def __str__(self):
        return f"{self.name} (Age: {self.age}) - {self.booking.pnr_number}"

    class Meta:
        db_table = 'passengers'

