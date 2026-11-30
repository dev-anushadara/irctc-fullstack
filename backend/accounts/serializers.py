"""
Accounts App - Serializers

Serializers convert Python objects (database models) to/from JSON.
"""

from django.contrib.auth.models import User
from rest_framework import serializers
from .models import UserProfile


class UserProfileSerializer(serializers.ModelSerializer):
    """Serializer for UserProfile model (the extra fields)."""

    class Meta:
        model = UserProfile
        fields = [
            'phone_number', 'date_of_birth', 'gender',
            'address', 'city', 'state', 'pincode'
        ]


class RegisterSerializer(serializers.ModelSerializer):
    """
    Serializer for user registration.
    Accepts either:
      - Frontend format: { name, email, phone, password }
      - Standard format: { username, email, first_name, last_name, password, confirm_password, phone_number }
    """

    name = serializers.CharField(write_only=True, required=False, allow_blank=True)
    username = serializers.CharField(required=False, allow_blank=True)
    password = serializers.CharField(write_only=True, min_length=6)
    confirm_password = serializers.CharField(write_only=True, required=False, allow_blank=True)
    phone = serializers.CharField(write_only=True, required=False, allow_blank=True)
    phone_number = serializers.CharField(required=False, allow_blank=True)
    date_of_birth = serializers.DateField(required=False, allow_null=True)
    gender = serializers.ChoiceField(
        choices=[('M', 'Male'), ('F', 'Female'), ('O', 'Other')],
        required=False,
        allow_blank=True
    )

    class Meta:
        model = User
        fields = [
            'username', 'email', 'name', 'first_name', 'last_name',
            'password', 'confirm_password', 'phone',
            'phone_number', 'date_of_birth', 'gender'
        ]

    def validate(self, data):
        confirm = data.get('confirm_password')
        if confirm and data['password'] != confirm:
            raise serializers.ValidationError({"confirm_password": "Passwords do not match."})
        return data

    def validate_email(self, value):
        clean_email = value.strip().lower()
        if User.objects.filter(email__iexact=clean_email).exists():
            raise serializers.ValidationError("A user with this email already exists.")
        return clean_email

    def create(self, validated_data):
        validated_data.pop('confirm_password', None)
        full_name = validated_data.pop('name', '').strip()
        phone = validated_data.pop('phone', '') or validated_data.pop('phone_number', '')
        date_of_birth = validated_data.pop('date_of_birth', None)
        gender = validated_data.pop('gender', '')

        if full_name and not validated_data.get('first_name'):
            parts = full_name.split(' ', 1)
            validated_data['first_name'] = parts[0]
            if len(parts) > 1:
                validated_data['last_name'] = parts[1]

        if not validated_data.get('username'):
            base_username = validated_data['email'].split('@')[0]
            username = base_username
            counter = 1
            while User.objects.filter(username=username).exists():
                username = f"{base_username}{counter}"
                counter += 1
            validated_data['username'] = username

        user = User.objects.create_user(**validated_data)

        UserProfile.objects.create(
            user=user,
            phone_number=phone,
            date_of_birth=date_of_birth,
            gender=gender,
        )

        return user


class UserSerializer(serializers.ModelSerializer):
    """
    Serializer for returning and updating user data.
    Includes flattened 'name' and 'phone' alongside nested 'profile' for React compatibility.
    """
    profile = UserProfileSerializer(read_only=True)
    name = serializers.SerializerMethodField()
    phone = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name', 'name', 'phone', 'profile']
        read_only_fields = ['id', 'username', 'email']

    def get_name(self, obj):
        full = f"{obj.first_name} {obj.last_name}".strip()
        return full or obj.username

    def get_phone(self, obj):
        profile = getattr(obj, 'profile', None)
        return profile.phone_number if profile else ''
