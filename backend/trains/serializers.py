"""
Trains App - Serializers

Convert Train, Station, Schedule model data to/from JSON.
"""

from datetime import datetime, timedelta
from rest_framework import serializers
from .models import Train, Station, TrainSchedule, SeatClass


class StationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Station
        fields = ['id', 'name', 'code', 'city', 'state', 'zone']


class SeatClassSerializer(serializers.ModelSerializer):
    class Meta:
        model = SeatClass
        fields = ['id', 'class_code', 'total_seats', 'fare_per_km']


class TrainScheduleSerializer(serializers.ModelSerializer):
    station = StationSerializer(read_only=True)

    class Meta:
        model = TrainSchedule
        fields = [
            'id', 'station', 'stop_number', 'day_number',
            'arrival_time', 'departure_time', 'halt_minutes',
            'distance_from_source'
        ]


def _compute_train_timings(train, from_code=None, to_code=None):
    """Compute departure, arrival, duration, and distance between two stops."""
    schedules = list(train.schedule.select_related('station').order_by('stop_number'))
    if not schedules:
        return '--:--', '--:--', '--', 500

    first = schedules[0]
    last = schedules[-1]
    if from_code:
        match = next((s for s in schedules if s.station.code == from_code), None)
        if match:
            first = match
    if to_code:
        match = next((s for s in schedules if s.station.code == to_code), None)
        if match:
            last = match

    dep_time = first.departure_time or first.arrival_time
    arr_time = last.arrival_time or last.departure_time
    dep_str = dep_time.strftime('%H:%M') if dep_time else '--:--'
    arr_str = arr_time.strftime('%H:%M') if arr_time else '--:--'

    duration_str = '--'
    if dep_time and arr_time:
        base = datetime(2026, 1, 1)
        dt1 = datetime.combine(base.date(), dep_time) + timedelta(days=first.day_number - 1)
        dt2 = datetime.combine(base.date(), arr_time) + timedelta(days=last.day_number - 1)
        diff = dt2 - dt1
        total_mins = max(int(diff.total_seconds() // 60), 0)
        hours, mins = divmod(total_mins, 60)
        duration_str = f"{hours}h {mins:02d}m"

    distance = max(last.distance_from_source - first.distance_from_source, 100)
    return dep_str, arr_str, duration_str, distance


def _get_days_of_week(obj):
    days = []
    if obj.runs_on_monday: days.append('Mon')
    if obj.runs_on_tuesday: days.append('Tue')
    if obj.runs_on_wednesday: days.append('Wed')
    if obj.runs_on_thursday: days.append('Thu')
    if obj.runs_on_friday: days.append('Fri')
    if obj.runs_on_saturday: days.append('Sat')
    if obj.runs_on_sunday: days.append('Sun')
    return days


class TrainListSerializer(serializers.ModelSerializer):
    """
    Serializer for train search results and listings.
    Provides both REST fields and frontend-compatible fields (number, name, from, to, classes, etc.).
    """
    source_station = StationSerializer(read_only=True)
    destination_station = StationSerializer(read_only=True)
    seat_classes = SeatClassSerializer(many=True, read_only=True)
    train_type_display = serializers.CharField(source='get_train_type_display', read_only=True)

    # Frontend-compatible fields
    number = serializers.CharField(source='train_number', read_only=True)
    name = serializers.CharField(source='train_name', read_only=True)
    type = serializers.CharField(source='get_train_type_display', read_only=True)
    from_code = serializers.SerializerMethodField()
    to_code = serializers.SerializerMethodField()
    departure = serializers.SerializerMethodField()
    arrival = serializers.SerializerMethodField()
    duration = serializers.SerializerMethodField()
    daysOfWeek = serializers.SerializerMethodField()
    classes = serializers.SerializerMethodField()

    class Meta:
        model = Train
        fields = [
            'id', 'train_number', 'train_name', 'train_type', 'train_type_display',
            'number', 'name', 'type', 'from_code', 'to_code',
            'departure', 'arrival', 'duration', 'daysOfWeek', 'classes',
            'source_station', 'destination_station',
            'runs_on_monday', 'runs_on_tuesday', 'runs_on_wednesday',
            'runs_on_thursday', 'runs_on_friday', 'runs_on_saturday', 'runs_on_sunday',
            'seat_classes'
        ]

    def to_representation(self, instance):
        data = super().to_representation(instance)
        data['from'] = data.pop('from_code')
        data['to'] = data.pop('to_code')
        return data

    def get_from_code(self, obj):
        return self.context.get('from_code') or obj.source_station.code

    def get_to_code(self, obj):
        return self.context.get('to_code') or obj.destination_station.code

    def get_departure(self, obj):
        dep, _, _, _ = _compute_train_timings(
            obj, self.context.get('from_code'), self.context.get('to_code')
        )
        return dep

    def get_arrival(self, obj):
        _, arr, _, _ = _compute_train_timings(
            obj, self.context.get('from_code'), self.context.get('to_code')
        )
        return arr

    def get_duration(self, obj):
        _, _, dur, _ = _compute_train_timings(
            obj, self.context.get('from_code'), self.context.get('to_code')
        )
        return dur

    def get_daysOfWeek(self, obj):
        return _get_days_of_week(obj)

    def get_classes(self, obj):
        from bookings.models import Passenger
        _, _, _, distance = _compute_train_timings(
            obj, self.context.get('from_code'), self.context.get('to_code')
        )
        travel_date = self.context.get('travel_date')
        result = {}
        for sc in obj.seat_classes.all():
            booked = 0
            if travel_date:
                booked = Passenger.objects.filter(
                    booking__train=obj,
                    booking__journey_date=travel_date,
                    booking__seat_class=sc,
                    booking__status__in=['CONFIRMED', 'PENDING'],
                ).count()
            available = max(sc.total_seats - booked, 0)
            fare = int(round(float(sc.fare_per_km) * distance))
            result[sc.class_code] = {
                'fare': fare,
                'available': available,
            }
        return result


class TrainDetailSerializer(TrainListSerializer):
    """
    Full serializer for train detail / live status page.
    Includes complete schedule/route.
    """
    schedule = TrainScheduleSerializer(many=True, read_only=True)
    route = serializers.SerializerMethodField()

    class Meta(TrainListSerializer.Meta):
        fields = TrainListSerializer.Meta.fields + ['schedule', 'route']

    def get_route(self, obj):
        return [
            {
                'station': s.station.code,
                'name': s.station.name,
                'arrival': s.arrival_time.strftime('%H:%M') if s.arrival_time else '--',
                'departure': s.departure_time.strftime('%H:%M') if s.departure_time else '--',
                'day': s.day_number,
                'distance': s.distance_from_source,
            }
            for s in obj.schedule.select_related('station').order_by('stop_number')
        ]
