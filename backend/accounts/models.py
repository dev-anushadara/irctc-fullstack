"""
Accounts App - Models

Defines the database table structure for user accounts.
We extend Django's built-in User model with extra fields
like phone number and date of birth (needed for IRCTC-style registration).
"""

from django.db import models
from django.contrib.auth.models import User


class UserProfile(models.Model):
    """
    Extra profile information for each user.
    Linked 1-to-1 with Django's built-in User model.
    
    Django's User already gives us:
      - username, email, password, first_name, last_name
    
    We add IRCTC-specific fields here.
    """

    # Link to Django's built-in User - when User is deleted, profile is too
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')

    # Phone number for booking confirmations
    phone_number = models.CharField(max_length=15, blank=True, null=True)

    # Date of birth (required for concession checks)
    date_of_birth = models.DateField(blank=True, null=True)

    # Gender choices
    GENDER_CHOICES = [
        ('M', 'Male'),
        ('F', 'Female'),
        ('O', 'Other'),
    ]
    gender = models.CharField(max_length=1, choices=GENDER_CHOICES, blank=True, null=True)

    # Address fields
    address = models.TextField(blank=True, null=True)
    city = models.CharField(max_length=100, blank=True, null=True)
    state = models.CharField(max_length=100, blank=True, null=True)
    pincode = models.CharField(max_length=10, blank=True, null=True)

    # Timestamps - automatically set
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Profile of {self.user.username}"

    class Meta:
        db_table = 'user_profiles'
        verbose_name = 'User Profile'
        verbose_name_plural = 'User Profiles'

