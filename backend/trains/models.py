"""
Trains App - Models

Defines database tables for:
  - Train (the actual train with number, name, type)
  - Station (all railway stations)
  - TrainSchedule (which stations a train stops at and when)
  - TrainClass (seat classes like Sleeper, 3AC, 2AC, 1AC)
"""

from django.db import models


class Station(models.Model):
    """
    Represents a railway station.
    Example: New Delhi (NDLS), Mumbai Central (BCT)
    """
    name = models.CharField(max_length=200)
    code = models.CharField(max_length=10, unique=True)  # e.g., "NDLS", "BCT"
    city = models.CharField(max_length=100)
    state = models.CharField(max_length=100)
    zone = models.CharField(max_length=50, blank=True)   # e.g., "Northern Railway"

    def __str__(self):
        return f"{self.name} ({self.code})"

    class Meta:
        db_table = 'stations'
        ordering = ['name']


class Train(models.Model):
    """
    Represents a train (like Rajdhani Express, Shatabdi, etc.)
    """
    TRAIN_TYPES = [
        ('EXP', 'Express'),
        ('SUPER', 'Superfast'),
        ('RAJ', 'Rajdhani'),
        ('SHA', 'Shatabdi'),
        ('DUR', 'Duronto'),
        ('INT', 'Intercity'),
        ('PAS', 'Passenger'),
        ('LOC', 'Local'),
    ]

    train_number = models.CharField(max_length=10, unique=True)  # e.g., "12301"
    train_name = models.CharField(max_length=200)                # e.g., "Howrah Rajdhani"
    train_type = models.CharField(max_length=10, choices=TRAIN_TYPES, default='EXP')

    # Source and destination (terminal stations)
    source_station = models.ForeignKey(
        Station, on_delete=models.PROTECT,
        related_name='trains_from'
    )
    destination_station = models.ForeignKey(
        Station, on_delete=models.PROTECT,
        related_name='trains_to'
    )

    # Days of operation (True = runs on that day)
    runs_on_monday = models.BooleanField(default=True)
    runs_on_tuesday = models.BooleanField(default=True)
    runs_on_wednesday = models.BooleanField(default=True)
    runs_on_thursday = models.BooleanField(default=True)
    runs_on_friday = models.BooleanField(default=True)
    runs_on_saturday = models.BooleanField(default=True)
    runs_on_sunday = models.BooleanField(default=True)

    is_active = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.train_number} - {self.train_name}"

    class Meta:
        db_table = 'trains'
        ordering = ['train_number']


class TrainSchedule(models.Model):
    """
    The schedule/route of a train.
    Each row = one stop on the train's route.
    
    Example: Train 12301 stops at:
      - Station 1: Howrah, Day 1, Departs 16:55
      - Station 2: Asansol, Day 1, Arrives 19:08, Departs 19:10
      - Station 3: New Delhi, Day 2, Arrives 10:00
    """
    train = models.ForeignKey(Train, on_delete=models.CASCADE, related_name='schedule')
    station = models.ForeignKey(Station, on_delete=models.PROTECT)

    stop_number = models.PositiveIntegerField()   # 1st stop, 2nd stop, etc.
    day_number = models.PositiveIntegerField(default=1)  # Journey day (1, 2, 3...)

    arrival_time = models.TimeField(null=True, blank=True)   # null for first station
    departure_time = models.TimeField(null=True, blank=True) # null for last station

    halt_minutes = models.PositiveIntegerField(default=0)    # Time train stops at station

    # Distance from source station in km
    distance_from_source = models.PositiveIntegerField(default=0)

    class Meta:
        db_table = 'train_schedules'
        unique_together = ['train', 'station']
        ordering = ['stop_number']

    def __str__(self):
        return f"{self.train.train_number} @ {self.station.code} (Stop {self.stop_number})"


class SeatClass(models.Model):
    """
    Seat classes available on a train.
    Example: Sleeper (SL), 3rd AC (3A), 2nd AC (2A), 1st AC (1A)
    """
    CLASS_CODES = [
        ('1A', 'First AC'),
        ('2A', 'Second AC'),
        ('3A', 'Third AC'),
        ('SL', 'Sleeper'),
        ('CC', 'Chair Car'),
        ('2S', 'Second Sitting'),
        ('FC', 'First Class'),
    ]

    train = models.ForeignKey(Train, on_delete=models.CASCADE, related_name='seat_classes')
    class_code = models.CharField(max_length=5, choices=CLASS_CODES)
    total_seats = models.PositiveIntegerField()
    fare_per_km = models.DecimalField(max_digits=6, decimal_places=2)  # Base fare

    def __str__(self):
        return f"{self.train.train_number} - {self.class_code}"

    class Meta:
        db_table = 'seat_classes'
        unique_together = ['train', 'class_code']

