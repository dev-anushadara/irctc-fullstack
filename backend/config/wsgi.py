"""
WSGI config for IRCTC Railway Reservation project.

WSGI = Web Server Gateway Interface.
This file is used by production web servers (like Gunicorn) to serve Django.
You don't need to modify this file.
"""

import os
from django.core.wsgi import get_wsgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')

application = get_wsgi_application()

