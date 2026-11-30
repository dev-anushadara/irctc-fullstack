"""
Accounts App - Views

Handles registration, login (by email or username), logout, and profile updates.
"""

from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from rest_framework import status, generics
from rest_framework.exceptions import AuthenticationFailed
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework_simplejwt.tokens import RefreshToken

from .models import UserProfile
from .serializers import RegisterSerializer, UserSerializer


class LoginView(APIView):
    """
    POST /api/auth/login/

    Accepts either:
      - { "email": "...", "password": "..." }
      - { "username": "...", "password": "..." }
    Returns: { "access": "...", "refresh": "...", "user": {...} }
    """
    permission_classes = [AllowAny]

    def post(self, request):
        identifier = (
            request.data.get('email')
            or request.data.get('username')
            or ''
        ).strip()
        password = request.data.get('password', '')

        if not identifier or not password:
            return Response(
                {'detail': 'Please provide email/username and password.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        user_obj = None
        if '@' in identifier:
            user_obj = User.objects.filter(email__iexact=identifier).first()
        else:
            user_obj = User.objects.filter(username__iexact=identifier).first()

        if not user_obj:
            raise AuthenticationFailed('Invalid email or password.')

        user = authenticate(username=user_obj.username, password=password)
        if not user:
            raise AuthenticationFailed('Invalid email or password.')

        refresh = RefreshToken.for_user(user)
        return Response({
            'access': str(refresh.access_token),
            'refresh': str(refresh),
            'user': UserSerializer(user).data,
        }, status=status.HTTP_200_OK)


class RegisterView(generics.CreateAPIView):
    """
    POST /api/auth/register/
    Creates a new user + profile and returns JWT tokens.
    """
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()

        refresh = RefreshToken.for_user(user)

        return Response({
            'message': 'Account created successfully!',
            'user': UserSerializer(user).data,
            'tokens': {
                'access': str(refresh.access_token),
                'refresh': str(refresh),
            }
        }, status=status.HTTP_201_CREATED)


class LogoutView(APIView):
    """
    POST /api/auth/logout/
    """
    permission_classes = [IsAuthenticated]

    def post(self, request):
        return Response({'message': 'Logged out successfully.'}, status=status.HTTP_200_OK)


class UserProfileView(APIView):
    """
    GET  /api/auth/profile/   -> Get current user's profile
    PUT  /api/auth/profile/   -> Update current user's profile
    PATCH /api/auth/profile/  -> Partially update profile
    """
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response(UserSerializer(request.user).data)

    def _update(self, request):
        user = request.user
        profile, _ = UserProfile.objects.get_or_create(user=user)

        name = request.data.get('name')
        if name is not None:
            parts = name.strip().split(' ', 1)
            user.first_name = parts[0]
            user.last_name = parts[1] if len(parts) > 1 else ''
        if 'first_name' in request.data:
            user.first_name = request.data['first_name']
        if 'last_name' in request.data:
            user.last_name = request.data['last_name']
        user.save()

        phone = request.data.get('phone') or request.data.get('phone_number')
        if phone is not None:
            profile.phone_number = phone

        gender = request.data.get('gender')
        if gender is not None:
            g_map = {'male': 'M', 'female': 'F', 'other': 'O', 'm': 'M', 'f': 'F', 'o': 'O'}
            profile.gender = g_map.get(str(gender).lower(), profile.gender)

        for field in ['date_of_birth', 'address', 'city', 'state', 'pincode']:
            if field in request.data and request.data[field] != '':
                setattr(profile, field, request.data[field])

        profile.save()
        return Response(UserSerializer(user).data, status=status.HTTP_200_OK)

    def put(self, request):
        return self._update(request)

    def patch(self, request):
        return self._update(request)
