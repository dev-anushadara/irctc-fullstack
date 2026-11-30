# 🚂 IRCTC Railway Reservation — Full-Stack Web Application

A full-stack railway reservation system built with **React, Vite, Material UI, Axios** on the frontend and **Python, Django, Django REST Framework, JWT Authentication, MySQL** on the backend.

## ✨ Features
- **Authentication (JWT):** User registration, login, token refresh, logout, and editable user profile.
- **Train Search:** Search trains between 59+ Indian railway stations with class-wise fare and real-time seat availability.
- **Ticket Booking:** Multi-passenger booking (up to 6 passengers) with berth preferences, atomic seat allocation (`CNF` / `WL`), and 10-digit PNR generation.
- **PNR Status & Management:** Public PNR status lookup, My Bookings history, and ticket cancellation.

## 🛠️ Tech Stack
- **Frontend:** React 19, Vite, Material UI (MUI), React Router, Axios
- **Backend:** Python 3.13, Django 5, Django REST Framework, SimpleJWT, django-cors-headers, PyMySQL
- **Database:** MySQL 8.0

## 🚀 Local Setup

### 1. Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env   # Fill in SECRET_KEY and MySQL credentials
python manage.py migrate
python manage.py seed_trains
python manage.py runserver
```

### 2. Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
