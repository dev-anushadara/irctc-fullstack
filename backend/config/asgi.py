"""
ASGI config for IRCTC Railway Reservation project.

ASGI = Asynchronous Server Gateway Interface.
Used for async features like WebSockets (future use).
"""

import os
from django.core.asgi import get_asgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')

application = get_asgi_application()

