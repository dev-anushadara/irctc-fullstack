"""
Management command: python manage.py seed_trains

Populates MySQL with:
  - Indian Railway Stations
  - Realistic Trains with Schedules and Seat Classes
  - Demo user (demo@irctc.co.in / password123)
  - Sample PNR booking for testing
"""

from datetime import time, date, timedelta
from decimal import Decimal
from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from accounts.models import UserProfile
from trains.models import Station, Train, TrainSchedule, SeatClass
from bookings.models import Booking, Passenger


STATIONS = [
    ('NDLS', 'New Delhi', 'Delhi', 'Delhi', 'Northern Railway'),
    ('BCT', 'Mumbai Central', 'Mumbai', 'Maharashtra', 'Western Railway'),
    ('CSMT', 'Chhatrapati Shivaji Maharaj Terminus', 'Mumbai', 'Maharashtra', 'Central Railway'),
    ('HWH', 'Howrah Junction', 'Kolkata', 'West Bengal', 'Eastern Railway'),
    ('MAS', 'Chennai Central', 'Chennai', 'Tamil Nadu', 'Southern Railway'),
    ('SBC', 'KSR Bengaluru', 'Bengaluru', 'Karnataka', 'South Western Railway'),
    ('SC', 'Secunderabad Junction', 'Hyderabad', 'Telangana', 'South Central Railway'),
    ('HYB', 'Hyderabad Deccan', 'Hyderabad', 'Telangana', 'South Central Railway'),
    ('JP', 'Jaipur Junction', 'Jaipur', 'Rajasthan', 'North Western Railway'),
    ('ADI', 'Ahmedabad Junction', 'Ahmedabad', 'Gujarat', 'Western Railway'),
    ('PUNE', 'Pune Junction', 'Pune', 'Maharashtra', 'Central Railway'),
    ('LKO', 'Lucknow Charbagh', 'Lucknow', 'Uttar Pradesh', 'Northern Railway'),
    ('CNB', 'Kanpur Central', 'Kanpur', 'Uttar Pradesh', 'North Central Railway'),
    ('AGC', 'Agra Cantt', 'Agra', 'Uttar Pradesh', 'North Central Railway'),
    ('PNBE', 'Patna Junction', 'Patna', 'Bihar', 'East Central Railway'),
    ('BPL', 'Bhopal Junction', 'Bhopal', 'Madhya Pradesh', 'West Central Railway'),
    ('NGP', 'Nagpur Junction', 'Nagpur', 'Maharashtra', 'Central Railway'),
    ('GWL', 'Gwalior Junction', 'Gwalior', 'Madhya Pradesh', 'North Central Railway'),
    ('JBP', 'Jabalpur Junction', 'Jabalpur', 'Madhya Pradesh', 'West Central Railway'),
    ('BSB', 'Varanasi Junction', 'Varanasi', 'Uttar Pradesh', 'Northern Railway'),
    ('CDG', 'Chandigarh Junction', 'Chandigarh', 'Chandigarh', 'Northern Railway'),
    ('ASR', 'Amritsar Junction', 'Amritsar', 'Punjab', 'Northern Railway'),
    ('DDN', 'Dehradun', 'Dehradun', 'Uttarakhand', 'Northern Railway'),
    ('UDZ', 'Udaipur City', 'Udaipur', 'Rajasthan', 'North Western Railway'),
    ('JU', 'Jodhpur Junction', 'Jodhpur', 'Rajasthan', 'North Western Railway'),
    ('AII', 'Ajmer Junction', 'Ajmer', 'Rajasthan', 'North Western Railway'),
    ('GKP', 'Gorakhpur Junction', 'Gorakhpur', 'Uttar Pradesh', 'North Eastern Railway'),
    ('DBG', 'Darbhanga Junction', 'Darbhanga', 'Bihar', 'East Central Railway'),
    ('RNC', 'Ranchi Junction', 'Ranchi', 'Jharkhand', 'South Eastern Railway'),
    ('TVC', 'Thiruvananthapuram Central', 'Thiruvananthapuram', 'Kerala', 'Southern Railway'),
    ('ERS', 'Ernakulam Junction', 'Kochi', 'Kerala', 'Southern Railway'),
    ('CBE', 'Coimbatore Junction', 'Coimbatore', 'Tamil Nadu', 'Southern Railway'),
    ('MDU', 'Madurai Junction', 'Madurai', 'Tamil Nadu', 'Southern Railway'),
    ('VSP', 'Visakhapatnam Junction', 'Visakhapatnam', 'Andhra Pradesh', 'East Coast Railway'),
    ('BZA', 'Vijayawada Junction', 'Vijayawada', 'Andhra Pradesh', 'South Central Railway'),
    ('GHY', 'Guwahati', 'Guwahati', 'Assam', 'Northeast Frontier Railway'),
    ('NJP', 'New Jalpaiguri', 'Siliguri', 'West Bengal', 'Northeast Frontier Railway'),
    ('SDAH', 'Sealdah', 'Kolkata', 'West Bengal', 'Eastern Railway'),
    ('RJT', 'Rajkot Junction', 'Rajkot', 'Gujarat', 'Western Railway'),
    ('SRT', 'Surat', 'Surat', 'Gujarat', 'Western Railway'),
    ('BRC', 'Vadodara Junction', 'Vadodara', 'Gujarat', 'Western Railway'),
    ('INDB', 'Indore Junction', 'Indore', 'Madhya Pradesh', 'Western Railway'),
    ('KGP', 'Kharagpur Junction', 'Kharagpur', 'West Bengal', 'South Eastern Railway'),
    ('DHN', 'Dhanbad Junction', 'Dhanbad', 'Jharkhand', 'East Central Railway'),
    ('MYS', 'Mysuru Junction', 'Mysuru', 'Karnataka', 'South Western Railway'),
    ('UBL', 'Hubballi Junction', 'Hubballi', 'Karnataka', 'South Western Railway'),
    ('RWL', 'Raipur Junction', 'Raipur', 'Chhattisgarh', 'South East Central Railway'),
    ('JAT', 'Jammu Tawi', 'Jammu', 'Jammu & Kashmir', 'Northern Railway'),
    ('KTW', 'Katra', 'Katra', 'Jammu & Kashmir', 'Northern Railway'),
    ('GNT', 'Guntur Junction', 'Guntur', 'Andhra Pradesh', 'South Central Railway'),
    ('TPTY', 'Tirupati', 'Tirupati', 'Andhra Pradesh', 'South Central Railway'),
    ('CLT', 'Kozhikode', 'Kozhikode', 'Kerala', 'Southern Railway'),
    ('PGT', 'Pondicherry', 'Puducherry', 'Puducherry', 'Southern Railway'),
    ('ALD', 'Prayagraj Junction', 'Prayagraj', 'Uttar Pradesh', 'North Central Railway'),
    ('MGS', 'Pt DD Upadhyaya Jn', 'Mughal Sarai', 'Uttar Pradesh', 'East Central Railway'),
    ('ASN', 'Asansol Junction', 'Asansol', 'West Bengal', 'Eastern Railway'),
    ('BWN', 'Barddhaman Junction', 'Barddhaman', 'West Bengal', 'Eastern Railway'),
    ('RTM', 'Ratlam Junction', 'Ratlam', 'Madhya Pradesh', 'Western Railway'),
    ('KOTA', 'Kota Junction', 'Kota', 'Rajasthan', 'West Central Railway'),
]


TRAINS = [
    {
        'number': '12301',
        'name': 'Howrah Rajdhani Express',
        'type': 'RAJ',
        'from': 'NDLS',
        'to': 'HWH',
        'classes': [('1A', 24, '2.90'), ('2A', 54, '1.70'), ('3A', 128, '1.20')],
        'route': [
            ('NDLS', None, time(16, 55), 1, 0),
            ('CNB', time(21, 15), time(21, 20), 1, 440),
            ('ALD', time(23, 25), time(23, 30), 1, 634),
            ('MGS', time(1, 30), time(1, 35), 2, 780),
            ('DHN', time(5, 5), time(5, 10), 2, 1035),
            ('ASN', time(6, 10), time(6, 12), 2, 1095),
            ('BWN', time(7, 45), time(7, 47), 2, 1195),
            ('HWH', time(9, 55), None, 2, 1450),
        ],
    },
    {
        'number': '12302',
        'name': 'New Delhi Rajdhani Express',
        'type': 'RAJ',
        'from': 'HWH',
        'to': 'NDLS',
        'classes': [('1A', 24, '2.90'), ('2A', 54, '1.70'), ('3A', 128, '1.20')],
        'route': [
            ('HWH', None, time(16, 50), 1, 0),
            ('DHN', time(20, 15), time(20, 20), 1, 259),
            ('MGS', time(0, 10), time(0, 15), 2, 670),
            ('CNB', time(4, 55), time(5, 0), 2, 1010),
            ('NDLS', time(10, 5), None, 2, 1450),
        ],
    },
    {
        'number': '12951',
        'name': 'Mumbai Rajdhani Express',
        'type': 'RAJ',
        'from': 'BCT',
        'to': 'NDLS',
        'classes': [('1A', 24, '3.40'), ('2A', 60, '2.00'), ('3A', 120, '1.35')],
        'route': [
            ('BCT', None, time(17, 40), 1, 0),
            ('SRT', time(20, 20), time(20, 25), 1, 263),
            ('BRC', time(22, 0), time(22, 5), 1, 392),
            ('RTM', time(1, 40), time(1, 45), 2, 620),
            ('KOTA', time(4, 10), time(4, 15), 2, 810),
            ('NDLS', time(8, 35), None, 2, 1384),
        ],
    },
    {
        'number': '12952',
        'name': 'New Delhi - Mumbai Rajdhani',
        'type': 'RAJ',
        'from': 'NDLS',
        'to': 'BCT',
        'classes': [('1A', 24, '3.40'), ('2A', 60, '2.00'), ('3A', 120, '1.35')],
        'route': [
            ('NDLS', None, time(16, 55), 1, 0),
            ('KOTA', time(21, 30), time(21, 35), 1, 465),
            ('RTM', time(0, 20), time(0, 25), 2, 730),
            ('BRC', time(3, 50), time(3, 55), 2, 992),
            ('SRT', time(5, 30), time(5, 35), 2, 1121),
            ('BCT', time(8, 35), None, 2, 1384),
        ],
    },
    {
        'number': '12002',
        'name': 'Bhopal Shatabdi Express',
        'type': 'SHA',
        'from': 'NDLS',
        'to': 'BPL',
        'classes': [('1A', 30, '2.80'), ('CC', 180, '1.45')],
        'route': [
            ('NDLS', None, time(6, 0), 1, 0),
            ('AGC', time(7, 50), time(7, 55), 1, 195),
            ('GWL', time(9, 15), time(9, 20), 1, 313),
            ('BPL', time(14, 25), None, 1, 707),
        ],
    },
    {
        'number': '12259',
        'name': 'Sealdah Duronto Express',
        'type': 'DUR',
        'from': 'NDLS',
        'to': 'SDAH',
        'classes': [('1A', 18, '2.80'), ('2A', 48, '1.65'), ('3A', 144, '1.15')],
        'route': [
            ('NDLS', None, time(20, 15), 1, 0),
            ('CNB', time(1, 0), time(1, 5), 2, 440),
            ('DHN', time(8, 20), time(8, 25), 2, 1035),
            ('SDAH', time(11, 45), None, 2, 1455),
        ],
    },
    {
        'number': '12622',
        'name': 'Tamil Nadu Express',
        'type': 'SUPER',
        'from': 'NDLS',
        'to': 'MAS',
        'classes': [('1A', 18, '2.50'), ('2A', 48, '1.50'), ('3A', 144, '1.05'), ('SL', 360, '0.42')],
        'route': [
            ('NDLS', None, time(21, 5), 1, 0),
            ('AGC', time(23, 25), time(23, 30), 1, 195),
            ('BPL', time(5, 50), time(6, 0), 2, 707),
            ('NGP', time(11, 50), time(11, 55), 2, 1094),
            ('BZA', time(21, 40), time(21, 50), 2, 1756),
            ('MAS', time(6, 15), None, 3, 2182),
        ],
    },
    {
        'number': '12627',
        'name': 'Karnataka Express',
        'type': 'SUPER',
        'from': 'NDLS',
        'to': 'SBC',
        'classes': [('1A', 18, '2.50'), ('2A', 48, '1.45'), ('3A', 144, '1.00'), ('SL', 360, '0.40')],
        'route': [
            ('NDLS', None, time(20, 20), 1, 0),
            ('AGC', time(22, 50), time(22, 55), 1, 195),
            ('BPL', time(6, 15), time(6, 20), 2, 707),
            ('PUNE', time(21, 10), time(21, 20), 2, 1500),
            ('SBC', time(12, 0), None, 3, 2406),
        ],
    },
    {
        'number': '12123',
        'name': 'Deccan Queen Express',
        'type': 'INT',
        'from': 'CSMT',
        'to': 'PUNE',
        'classes': [('CC', 200, '1.80'), ('2S', 400, '0.65')],
        'route': [
            ('CSMT', None, time(17, 10), 1, 0),
            ('PUNE', time(20, 25), None, 1, 192),
        ],
    },
    {
        'number': '12124',
        'name': 'Deccan Queen Express',
        'type': 'INT',
        'from': 'PUNE',
        'to': 'CSMT',
        'classes': [('CC', 200, '1.80'), ('2S', 400, '0.65')],
        'route': [
            ('PUNE', None, time(7, 15), 1, 0),
            ('CSMT', time(10, 25), None, 1, 192),
        ],
    },
    {
        'number': '12841',
        'name': 'Coromandel Express',
        'type': 'SUPER',
        'from': 'HWH',
        'to': 'MAS',
        'classes': [('1A', 18, '2.45'), ('2A', 48, '1.45'), ('3A', 144, '1.00'), ('SL', 360, '0.40')],
        'route': [
            ('HWH', None, time(15, 20), 1, 0),
            ('KGP', time(17, 5), time(17, 10), 1, 116),
            ('VSP', time(4, 25), time(4, 45), 2, 880),
            ('BZA', time(10, 10), time(10, 20), 2, 1230),
            ('MAS', time(16, 50), None, 2, 1662),
        ],
    },
    {
        'number': '12724',
        'name': 'Telangana Express',
        'type': 'SUPER',
        'from': 'NDLS',
        'to': 'SC',
        'classes': [('1A', 18, '2.50'), ('2A', 48, '1.50'), ('3A', 144, '1.05'), ('SL', 360, '0.42')],
        'route': [
            ('NDLS', None, time(16, 0), 1, 0),
            ('AGC', time(18, 20), time(18, 25), 1, 195),
            ('BPL', time(1, 0), time(1, 10), 2, 707),
            ('NGP', time(7, 0), time(7, 5), 2, 1094),
            ('SC', time(16, 30), None, 2, 1666),
        ],
    },
    {
        'number': '12985',
        'name': 'Jaipur Double Decker',
        'type': 'INT',
        'from': 'JP',
        'to': 'NDLS',
        'classes': [('CC', 240, '1.75')],
        'route': [
            ('JP', None, time(6, 0), 1, 0),
            ('NDLS', time(10, 30), None, 1, 308),
        ],
    },
    {
        'number': '12933',
        'name': 'Karnavati Express',
        'type': 'INT',
        'from': 'BCT',
        'to': 'ADI',
        'classes': [('CC', 180, '1.65'), ('2S', 350, '0.55')],
        'route': [
            ('BCT', None, time(13, 40), 1, 0),
            ('SRT', time(17, 10), time(17, 15), 1, 263),
            ('BRC', time(18, 55), time(19, 0), 1, 392),
            ('ADI', time(21, 5), None, 1, 492),
        ],
    },
]


class Command(BaseCommand):
    help = 'Seeds the MySQL database with stations, trains, schedules, seat classes, and a demo user.'

    def handle(self, *args, **options):
        self.stdout.write('Seeding stations...')
        station_map = {}
        for code, name, city, state, zone in STATIONS:
            st, _ = Station.objects.update_or_create(
                code=code,
                defaults={'name': name, 'city': city, 'state': state, 'zone': zone},
            )
            station_map[code] = st

        self.stdout.write(self.style.SUCCESS(f'  -> {len(station_map)} stations ready.'))

        self.stdout.write('Seeding trains, schedules, and seat classes...')
        for t in TRAINS:
            train, _ = Train.objects.update_or_create(
                train_number=t['number'],
                defaults={
                    'train_name': t['name'],
                    'train_type': t['type'],
                    'source_station': station_map[t['from']],
                    'destination_station': station_map[t['to']],
                    'is_active': True,
                },
            )

            for code, total_seats, fare_per_km in t['classes']:
                SeatClass.objects.update_or_create(
                    train=train,
                    class_code=code,
                    defaults={
                        'total_seats': total_seats,
                        'fare_per_km': Decimal(fare_per_km),
                    },
                )

            for idx, (st_code, arr, dep, day, dist) in enumerate(t['route'], start=1):
                TrainSchedule.objects.update_or_create(
                    train=train,
                    station=station_map[st_code],
                    defaults={
                        'stop_number': idx,
                        'day_number': day,
                        'arrival_time': arr,
                        'departure_time': dep,
                        'halt_minutes': 5 if (arr and dep) else 0,
                        'distance_from_source': dist,
                    },
                )

        self.stdout.write(self.style.SUCCESS(f'  -> {len(TRAINS)} trains ready.'))

        # Create Demo User for one-click login
        demo_user, created = User.objects.get_or_create(
            username='demo',
            defaults={
                'email': 'demo@irctc.co.in',
                'first_name': 'Dev Anush',
                'last_name': 'Adara',
            },
        )
        if created:
            demo_user.set_password('password123')
            demo_user.save()
        UserProfile.objects.get_or_create(
            user=demo_user,
            defaults={'phone_number': '9876543210', 'gender': 'M'},
        )
        self.stdout.write(self.style.SUCCESS('  -> Demo user ready (demo@irctc.co.in / password123).'))

        # Create a sample booking so PNR Status check works immediately
        sample_train = Train.objects.get(train_number='12301')
        sample_class = SeatClass.objects.get(train=sample_train, class_code='3A')
        sample_booking, b_created = Booking.objects.get_or_create(
            pnr_number='8429105732',
            defaults={
                'user': demo_user,
                'train': sample_train,
                'from_station': station_map['NDLS'],
                'to_station': station_map['HWH'],
                'seat_class': sample_class,
                'journey_date': date.today() + timedelta(days=7),
                'status': 'CONFIRMED',
                'quota': 'GN',
                'total_fare': Decimal('1740.00'),
                'convenience_fee': Decimal('17.70'),
            },
        )
        if b_created:
            Passenger.objects.create(
                booking=sample_booking,
                name='Dev Anush Adara',
                age=26,
                gender='M',
                berth_preference='LB',
                coach_number='B2',
                seat_number='18',
                passenger_status='CNF/B2/18',
            )
        self.stdout.write(self.style.SUCCESS('  -> Sample PNR 8429105732 ready.'))

