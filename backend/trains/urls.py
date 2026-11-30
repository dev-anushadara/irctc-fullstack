"""
Trains App - URL Routes

All prefixed with /api/trains/ (set in config/urls.py).
"""

from django.urls import path
from . import views

urlpatterns = [
    # GET /api/trains/                           -> List all trains
    path('', views.TrainListView.as_view(), name='train-list'),

    # GET /api/trains/search/?from=NDLS&to=BCT&date=2024-12-25
    path('search/', views.TrainSearchView.as_view(), name='train-search'),

    # GET /api/trains/stations/?search=Delhi     -> Autocomplete stations
    path('stations/', views.StationListView.as_view(), name='station-list'),

    # GET /api/trains/12301/                     -> Train detail + schedule
    path('<str:train_number>/', views.TrainDetailView.as_view(), name='train-detail'),
]

