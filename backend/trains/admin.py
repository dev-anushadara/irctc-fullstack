"""
Trains App - Admin Configuration
"""

from django.contrib import admin
from .models import Train, Station, TrainSchedule, SeatClass


@admin.register(Station)
class StationAdmin(admin.ModelAdmin):
    list_display = ['code', 'name', 'city', 'state', 'zone']
    search_fields = ['name', 'code', 'city']
    ordering = ['code']


class TrainScheduleInline(admin.TabularInline):
    model = TrainSchedule
    extra = 0
    ordering = ['stop_number']


class SeatClassInline(admin.TabularInline):
    model = SeatClass
    extra = 0


@admin.register(Train)
class TrainAdmin(admin.ModelAdmin):
    list_display = ['train_number', 'train_name', 'train_type',
                    'source_station', 'destination_station', 'is_active']
    list_filter = ['train_type', 'is_active']
    search_fields = ['train_number', 'train_name']
    inlines = [SeatClassInline, TrainScheduleInline]


@admin.register(TrainSchedule)
class TrainScheduleAdmin(admin.ModelAdmin):
    list_display = ['train', 'station', 'stop_number', 'arrival_time', 'departure_time']
    list_filter = ['train']
    ordering = ['train', 'stop_number']


@admin.register(SeatClass)
class SeatClassAdmin(admin.ModelAdmin):
    list_display = ['train', 'class_code', 'total_seats', 'fare_per_km']

