"""
Bookings App - Views

Handles:
  - Creating bookings (POST /api/bookings/create/)
  - Listing user's bookings (GET /api/bookings/)
  - Viewing booking detail (GET /api/bookings/<pnr>/)
  - Public PNR status check (GET /api/bookings/pnr-status/?pnr=...)
  - Cancelling bookings (POST /api/bookings/<pnr>/cancel/)
"""

from decimal import Decimal
from django.db import transaction
from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from trains.models import Train, Station, SeatClass, TrainSchedule
from .models import Booking, Passenger
from .serializers import (
    BookingCreateSerializer,
    BookingListSerializer,
    BookingDetailSerializer,
)


GENDER_MAP = {
    'male': 'M', 'm': 'M',
    'female': 'F', 'f': 'F',
    'other': 'O', 'o': 'O',
}

BERTH_MAP = {
    'lower': 'LB', 'lower berth': 'LB', 'lb': 'LB',
    'middle': 'MB', 'middle berth': 'MB', 'mb': 'MB',
    'upper': 'UB', 'upper berth': 'UB', 'ub': 'UB',
    'side lower': 'SL', 'sl': 'SL',
    'side upper': 'SU', 'su': 'SU',
    'window seat': 'WS', 'ws': 'WS',
    'no preference': 'ANY', 'any': 'ANY',
}


class CreateBookingView(APIView):
    """
    POST /api/bookings/create/
    Creates a new ticket booking with passengers inside an atomic transaction.
    """
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = BookingCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data

        train = Train.objects.filter(
            train_number=data['train_number'],
            is_active=True
        ).first()
        if not train:
            return Response(
                {'error': f"Train {data['train_number']} not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        from_station = Station.objects.filter(code__iexact=data['from_station']).first()
        to_station = Station.objects.filter(code__iexact=data['to_station']).first()
        if not from_station or not to_station:
            return Response(
                {'error': 'Invalid source or destination station code.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        seat_class = SeatClass.objects.filter(
            train=train,
            class_code__iexact=data['class_code']
        ).first()
        if not seat_class:
            return Response(
                {'error': f"Class {data['class_code']} is not available on this train."},
                status=status.HTTP_400_BAD_REQUEST
            )

        passengers_data = data['passengers']
        journey_date = data['journey_date']

        with transaction.atomic():
            booked_count = Passenger.objects.filter(
                booking__train=train,
                booking__journey_date=journey_date,
                booking__seat_class=seat_class,
                booking__status__in=['CONFIRMED', 'PENDING'],
            ).count()

            # Calculate distance between stops if schedule exists
            from_sched = TrainSchedule.objects.filter(train=train, station=from_station).first()
            to_sched = TrainSchedule.objects.filter(train=train, station=to_station).first()
            if from_sched and to_sched and to_sched.distance_from_source > from_sched.distance_from_source:
                distance = to_sched.distance_from_source - from_sched.distance_from_source
                fare_per_person = seat_class.fare_per_km * Decimal(distance)
            elif data.get('total_fare'):
                fare_per_person = Decimal(data['total_fare']) / Decimal(len(passengers_data))
            else:
                fare_per_person = seat_class.fare_per_km * Decimal(500)

            total_fare = round(fare_per_person * Decimal(len(passengers_data)), 2)
            convenience_fee = Decimal('17.70')

            all_confirmed = (booked_count + len(passengers_data)) <= seat_class.total_seats
            booking_status = 'CONFIRMED' if all_confirmed else 'WAITLISTED'

            booking = Booking.objects.create(
                user=request.user,
                train=train,
                from_station=from_station,
                to_station=to_station,
                seat_class=seat_class,
                journey_date=journey_date,
                status=booking_status,
                quota=data.get('quota', 'GN'),
                total_fare=total_fare,
                convenience_fee=convenience_fee,
            )

            coach_prefix = seat_class.class_code[0] if seat_class.class_code else 'S'
            for idx, p in enumerate(passengers_data):
                seat_idx = booked_count + idx + 1
                if seat_idx <= seat_class.total_seats:
                    coach_num = f"{coach_prefix}{((seat_idx - 1) // 72) + 1}"
                    seat_num = str(((seat_idx - 1) % 72) + 1)
                    p_status = f"CNF/{coach_num}/{seat_num}"
                else:
                    wl_num = seat_idx - seat_class.total_seats
                    coach_num = ''
                    seat_num = ''
                    p_status = f"WL/{wl_num}"

                gender = GENDER_MAP.get(str(p.get('gender', 'M')).lower(), 'M')
                berth_raw = p.get('berth_preference') or p.get('berth') or 'ANY'
                berth = BERTH_MAP.get(str(berth_raw).lower(), 'ANY')

                Passenger.objects.create(
                    booking=booking,
                    name=p['name'],
                    age=p['age'],
                    gender=gender,
                    berth_preference=berth,
                    coach_number=coach_num,
                    seat_number=seat_num,
                    passenger_status=p_status,
                )

        return Response(
            BookingDetailSerializer(booking).data,
            status=status.HTTP_201_CREATED
        )


class MyBookingsView(generics.ListAPIView):
    """
    GET /api/bookings/
    Returns all bookings for the currently logged-in user.
    """
    serializer_class = BookingListSerializer
    permission_classes = [IsAuthenticated]
    pagination_class = None

    def get_queryset(self):
        return Booking.objects.filter(user=self.request.user).select_related(
            'train', 'from_station', 'to_station', 'seat_class'
        ).prefetch_related('passengers')


class BookingDetailView(generics.RetrieveAPIView):
    """
    GET /api/bookings/<pnr_number>/
    Returns full booking detail for a PNR (only if it belongs to current user).
    """
    serializer_class = BookingDetailSerializer
    permission_classes = [IsAuthenticated]
    lookup_field = 'pnr_number'

    def get_queryset(self):
        return Booking.objects.filter(user=self.request.user)


class PNRStatusView(APIView):
    """
    GET /api/bookings/pnr-status/?pnr=1234567890
    Public PNR status check.
    """
    permission_classes = [AllowAny]

    def get(self, request):
        pnr = request.query_params.get('pnr', '').strip()

        if not pnr:
            return Response(
                {'error': 'Please provide a PNR number.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            booking = Booking.objects.select_related(
                'train', 'from_station', 'to_station', 'seat_class'
            ).prefetch_related('passengers').get(pnr_number=pnr)
        except Booking.DoesNotExist:
            return Response(
                {'error': 'No booking found with this PNR number.'},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = BookingDetailSerializer(booking)
        return Response(serializer.data)


class CancelBookingView(APIView):
    """
    POST /api/bookings/<pnr_number>/cancel/
    Cancel a booking. Only the booking owner can cancel.
    """
    permission_classes = [IsAuthenticated]

    def post(self, request, pnr_number):
        try:
            booking = Booking.objects.get(
                pnr_number=pnr_number,
                user=request.user
            )
        except Booking.DoesNotExist:
            return Response(
                {'error': 'Booking not found.'},
                status=status.HTTP_404_NOT_FOUND
            )

        if booking.status == 'CANCELLED':
            return Response(
                {'error': 'This booking is already cancelled.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        booking.status = 'CANCELLED'
        booking.save()
        booking.passengers.update(passenger_status='CAN')

        return Response(
            {
                'message': f'Booking {pnr_number} has been cancelled successfully.',
                'booking': BookingDetailSerializer(booking).data,
            },
            status=status.HTTP_200_OK
        )
