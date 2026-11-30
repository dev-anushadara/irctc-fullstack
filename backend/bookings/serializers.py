"""
Bookings App - Serializers
"""

from rest_framework import serializers
from .models import Booking, Passenger
from trains.serializers import TrainListSerializer, StationSerializer


class PassengerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Passenger
        fields = [
            'id', 'name', 'age', 'gender', 'berth_preference',
            'seat_number', 'coach_number', 'passenger_status'
        ]


class PassengerInputSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=100)
    age = serializers.IntegerField(min_value=1, max_value=125)
    gender = serializers.CharField(max_length=10)
    berth_preference = serializers.CharField(max_length=20, required=False, default='ANY')
    berth = serializers.CharField(max_length=20, required=False)


class BookingCreateSerializer(serializers.Serializer):
    train_number = serializers.CharField(max_length=10)
    from_station = serializers.CharField(max_length=10)
    to_station = serializers.CharField(max_length=10)
    class_code = serializers.CharField(max_length=5)
    journey_date = serializers.DateField()
    quota = serializers.CharField(max_length=5, required=False, default='GN')
    passengers = PassengerInputSerializer(many=True, min_length=1, max_length=6)
    total_fare = serializers.DecimalField(max_digits=10, decimal_places=2, required=False)


class BookingListSerializer(serializers.ModelSerializer):
    """Compact serializer for listing bookings (My Bookings page)."""
    train = TrainListSerializer(read_only=True)
    from_station = StationSerializer(read_only=True)
    to_station = StationSerializer(read_only=True)
    passengers = PassengerSerializer(many=True, read_only=True)
    passenger_count = serializers.SerializerMethodField()
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    class_code = serializers.CharField(source='seat_class.class_code', read_only=True)

    class Meta:
        model = Booking
        fields = [
            'id', 'pnr_number', 'train', 'from_station', 'to_station',
            'journey_date', 'status', 'status_display', 'seat_class', 'class_code',
            'total_fare', 'passenger_count', 'passengers', 'booked_at'
        ]

    def get_passenger_count(self, obj):
        return obj.passengers.count()


class BookingDetailSerializer(serializers.ModelSerializer):
    """Full serializer with passenger list (used for PNR check and booking detail)."""
    train = TrainListSerializer(read_only=True)
    from_station = StationSerializer(read_only=True)
    to_station = StationSerializer(read_only=True)
    passengers = PassengerSerializer(many=True, read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    class_code = serializers.CharField(source='seat_class.class_code', read_only=True)

    class Meta:
        model = Booking
        fields = [
            'id', 'pnr_number', 'train', 'from_station', 'to_station',
            'journey_date', 'status', 'status_display', 'seat_class', 'class_code',
            'quota', 'total_fare', 'convenience_fee', 'passengers', 'booked_at'
        ]


class PNRCheckSerializer(serializers.Serializer):
    """Simple serializer just for PNR check input."""
    pnr_number = serializers.CharField(max_length=15)
