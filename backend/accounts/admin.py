"""
Accounts App - Admin Configuration

Registers models with Django Admin panel (/admin/).
This lets you manage users and profiles through the browser-based admin UI.
"""

from django.contrib import admin
from django.contrib.auth.models import User
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import UserProfile


class UserProfileInline(admin.StackedInline):
    """Show UserProfile fields inside the User admin page."""
    model = UserProfile
    can_delete = False
    verbose_name_plural = 'Profile'
    fields = ['phone_number', 'date_of_birth', 'gender', 'city', 'state', 'pincode']


class UserAdmin(BaseUserAdmin):
    """Enhanced User admin that includes the profile inline."""
    inlines = [UserProfileInline]
    list_display = ['username', 'email', 'first_name', 'last_name', 'is_staff', 'date_joined']
    search_fields = ['username', 'email', 'first_name', 'last_name']


# Unregister the default User admin and replace with our enhanced one
admin.site.unregister(User)
admin.site.register(User, UserAdmin)

# Also register UserProfile separately for direct management
@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = ['user', 'phone_number', 'gender', 'city', 'state']
    search_fields = ['user__username', 'user__email', 'phone_number']

