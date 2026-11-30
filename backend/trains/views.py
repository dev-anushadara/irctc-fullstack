"""
Trains App - Views

Handles train search, listing, and detail API endpoints.
"""

from rest_framework import generics, filters
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Train, Station, TrainSchedule
from .serializers import (
    TrainListSerializer, TrainDetailSerializer,
    StationSerializer
)


class StationListView(generics.ListAPIView):
    """
    GET /api/trains/stations/?search=Delhi
    Returns all stations (unpaginated for fast autocomplete).
    """
    queryset = Station.objects.all()
    serializer_class = StationSerializer
    permission_classes = [AllowAny]
    pagination_class = None
    filter_backends = [filters.SearchFilter]
    search_fields = ['name', 'code', 'city']


class TrainSearchView(APIView):
    """
    GET /api/trains/search/?from=NDLS&to=BCT&date=2024-12-25&class=SL
    Finds all trains between two stations (matching schedule stops).
    """
    permission_classes = [AllowAny]

    def get(self, request):
        from_code = request.query_params.get('from', '').upper().strip()
        to_code = request.query_params.get('to', '').upper().strip()
        travel_date = request.query_params.get('date')
        class_filter = request.query_params.get('class', '').upper().strip()

        if not from_code or not to_code:
            return Response(
                {'error': 'Please provide both "from" and "to" station codes.'},
                status=400
            )

        trains_from_source = TrainSchedule.objects.filter(
            station__code=from_code
        ).values_list('train_id', 'stop_number')

        trains_to_dest = TrainSchedule.objects.filter(
            station__code=to_code
        ).values_list('train_id', 'stop_number')

        source_map = {t: s for t, s in trains_from_source}
        dest_map = {t: s for t, s in trains_to_dest}

        valid_train_ids = [
            train_id for train_id in source_map
            if train_id in dest_map
            and source_map[train_id] < dest_map[train_id]
        ]

        trains = Train.objects.filter(
            id__in=valid_train_ids,
            is_active=True
        ).select_related('source_station', 'destination_station').prefetch_related(
            'seat_classes', 'schedule__station'
        )

        if class_filter and class_filter != 'ALL':
            trains = trains.filter(seat_classes__class_code=class_filter).distinct()

        serializer = TrainListSerializer(
            trains,
            many=True,
            context={
                'from_code': from_code,
                'to_code': to_code,
                'travel_date': travel_date,
            }
        )
        return Response({
            'count': trains.count(),
            'from': from_code,
            'to': to_code,
            'date': travel_date,
            'trains': serializer.data
        })


class TrainDetailView(generics.RetrieveAPIView):
    """
    GET /api/trains/<train_number>/
    Returns full details of one train including complete route/schedule.
    """
    queryset = Train.objects.filter(is_active=True).prefetch_related('seat_classes', 'schedule__station')
    serializer_class = TrainDetailSerializer
    permission_classes = [AllowAny]
    lookup_field = 'train_number'


class TrainListView(generics.ListAPIView):
    """
    GET /api/trains/
    Lists all active trains. Supports search by name/number.
    """
    queryset = Train.objects.filter(is_active=True).select_related(
        'source_station', 'destination_station'
    ).prefetch_related('seat_classes', 'schedule__station')
    serializer_class = TrainDetailSerializer
    permission_classes = [AllowAny]
    pagination_class = None
    filter_backends = [filters.SearchFilter]
    search_fields = ['train_number', 'train_name']
