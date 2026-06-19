# 🚗 TripNow — Ride Sharing Platform

<div align="center">

![TripNow Banner](https://img.shields.io/badge/TripNow-Ride%20Sharing%20Platform-4F46E5?style=for-the-badge&logo=car&logoColor=white)

[![Laravel](https://img.shields.io/badge/Laravel-9.x-FF2D20?style=flat-square&logo=laravel&logoColor=white)](https://laravel.com)
[![React](https://img.shields.io/badge/React-18.x-61DAFB?style=flat-square&logo=react&logoColor=black)](https://reactjs.org)
[![Vite](https://img.shields.io/badge/Vite-7.x-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![MySQL](https://img.shields.io/badge/MySQL-8.x-4479A1?style=flat-square&logo=mysql&logoColor=white)](https://mysql.com)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

**A modern, full-stack ride-sharing web application connecting passengers with drivers for fast, convenient, and affordable transportation.**

[🚀 Live Demo](#) • [📖 Documentation](#installation) • [🐛 Report Bug](https://github.com/ASHiK-0007/TripNow/issues) • [✨ Request Feature](https://github.com/ASHiK-0007/TripNow/issues)

</div>

---

## 📋 Table of Contents

- [About the Project](#-about-the-project)
- [Features](#-features)
- [Tech Stack](#%EF%B8%8F-tech-stack)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Running the Application](#%EF%B8%8F-running-the-application)
- [Default Credentials](#-default-credentials)
- [API Overview](#-api-overview)
- [Security](#-security)
- [Contributing](#-contributing)
- [Author](#-author)
- [License](#-license)

---

## 🌟 About the Project

**TripNow** is a full-featured ride-sharing platform built as a **Web Development Lab Course Final Project**. It provides a seamless experience for three types of users:

- 🧑 **Riders** — Book rides, track drivers in real-time, view ride history, and rate their experience
- 🚘 **Drivers** — Accept ride requests, manage availability, track earnings and analytics
- 🛡️ **Admins** — Full control over users, drivers, rides, payments, and platform analytics

---

## ✨ Features

### 👤 Authentication & User Management
- Secure JWT-based authentication via **Laravel Sanctum**
- Role-based access control (`admin`, `driver`, `user`)
- User registration with username, email, and phone validation
- Profile management and password update

### 🛺 Ride Booking (Rider)
- Real-time ride booking with pickup & drop-off locations
- Live ride status tracking (pending → assigned → started → completed)
- Ride cancellation with reason
- Ride history with filters
- Review and rating system for drivers

### 🚗 Driver Dashboard
- Driver registration & document submission
- Approval workflow (pending → approved)
- Toggle availability (online / offline)
- Accept or reject ride requests
- Full earnings breakdown and analytics charts
- Trip history with status filters

### 🛡️ Admin Panel
- Dashboard with live statistics and KPIs
- User management (activate, deactivate, delete)
- Driver management (approve, reject, block)
- Ride management with bulk operations
- Finance management (transactions, revenue charts, payment methods)
- Analytics (peak hours, area statistics, vehicle type breakdown)
- Notification center

### 💳 Payments
- Multiple payment methods (cash, card, wallet, UPI, bank transfer)
- Transaction history
- Payment statistics and reporting

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Backend Framework** | Laravel 9.x (PHP 8.2) |
| **Frontend Framework** | React 18.x |
| **Build Tool** | Vite 7.x |
| **Styling** | Tailwind CSS |
| **Database** | MySQL 8.x (via XAMPP) |
| **Authentication** | Laravel Sanctum (Token-based) |
| **API Type** | RESTful API |
| **HTTP Client** | Fetch API / Axios |
| **Routing** | React Router v6 |
| **Package Manager** | Composer (PHP) + npm (JS) |

---

## 📁 Project Structure

```
Trip-Now/
├── backend/                    # Laravel REST API
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/    # API Controllers
│   │   │   └── Middleware/     # Auth & Role middleware
│   │   └── Models/             # Eloquent models
│   ├── config/                 # App configuration (cors, auth, db)
│   ├── database/               # Migrations & seeders
│   ├── routes/
│   │   └── api.php             # All API route definitions
│   ├── .env.example            # Environment template
│   └── composer.json           # PHP dependencies
│
├── frontend/                   # React + Vite SPA
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   ├── pages/              # Page-level components
│   │   │   ├── admin/          # Admin panel pages
│   │   │   └── ...             # Rider & Driver pages
│   │   ├── services/           # API service layer
│   │   └── App.jsx             # Root component & routing
│   ├── public/                 # Static assets
│   └── package.json            # Node dependencies
│
├── resources/                  # Additional resources / assets
├── tripnow.sql                 # Full database dump (with seed data)
├── SETUP.md                    # Quick setup guide
└── README.md                   # This file
```

---

## 📦 Prerequisites

Ensure you have the following installed before getting started:

| Tool | Version | Notes |
|------|---------|-------|
| PHP | >= 8.1 | Enable `zip`, `pdo_mysql`, `mbstring` extensions |
| Composer | >= 2.0 | PHP dependency manager |
| Node.js | >= 16.x | JavaScript runtime |
| npm | >= 8.x | Node package manager |
| MySQL | >= 5.7 | Or use XAMPP/MariaDB |
| XAMPP | Any | Recommended for local MySQL + Apache |

---

## 🚀 Installation

### Step 1 — Clone the Repository

```bash
git clone https://github.com/ASHiK-0007/TripNow.git
cd TripNow
```

### Step 2 — Backend Setup

```bash
cd backend

# Install PHP dependencies
composer install

# Copy and configure environment file
cp .env.example .env
```

Edit `backend/.env` with your database credentials:

```env
APP_NAME=TripNow
APP_ENV=local
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=tripnow_db
DB_USERNAME=root
DB_PASSWORD=           # Leave empty if using default XAMPP
```

```bash
# Generate application key
php artisan key:generate

# Create storage symlink
php artisan storage:link
```

### Step 3 — Database Setup

Open **phpMyAdmin** (`http://localhost/phpmyadmin`) or use the MySQL CLI:

```sql
CREATE DATABASE tripnow_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Then import the database dump:

```bash
# Using MySQL CLI (PowerShell)
Get-Content tripnow.sql | mysql -u root tripnow_db

# Or import via phpMyAdmin → Select tripnow_db → Import → Choose tripnow.sql
```

### Step 4 — Frontend Setup

```bash
cd ../frontend

# Install Node dependencies
npm install
```

---

## ▶️ Running the Application

> ⚠️ Make sure **XAMPP** is running with **Apache** and **MySQL** started.

### Terminal 1 — Start Backend

```bash
cd backend
php artisan serve
```
✅ Backend API running at: **http://localhost:8000**

### Terminal 2 — Start Frontend

```bash
cd frontend
npm run dev
```
✅ Frontend running at: **http://localhost:5173**

---

## 🔑 Default Credentials

| Role | Email / Username | Password |
|------|-----------------|----------|
| **Admin** | `admin` | `admin123` |
| **Driver** | `kamal@driver.com` | *(check users table)* |
| **Rider** | `jafor@gmail.com` | *(check users table)* |

> ⚠️ Change these credentials immediately in a production environment!

---

## 🔌 API Overview

Base URL: `http://localhost:8000/api`

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `POST` | `/register` | Register new user/driver | ❌ |
| `POST` | `/login` | Login (returns token) | ❌ |
| `POST` | `/logout` | Logout | ✅ |
| `GET` | `/user` | Get current user | ✅ |
| `POST` | `/rides/book` | Book a ride | ✅ |
| `GET` | `/rides` | Get user's rides | ✅ |
| `GET` | `/admin/dashboard` | Admin dashboard stats | ✅ Admin |
| `GET` | `/admin/drivers/all` | All drivers list | ✅ Admin |
| `GET` | `/driver/info` | Driver profile | ✅ Driver |
| `POST` | `/driver/rides/{id}/accept` | Accept a ride | ✅ Driver |

> See full route list: [`backend/routes/api.php`](backend/routes/api.php)

---

## 🔒 Security

- All authenticated routes are protected via **Laravel Sanctum** Bearer tokens
- Role-based middleware (`role:admin`, `role:driver`, `driver.approved`) enforces access control
- Never commit your `.env` file — it contains sensitive credentials
- Use **HTTPS** in production
- Rotate `APP_KEY` and database passwords before deploying

---

## 🤝 Contributing

This is a personal academic project. Contributions are not open to the public.

---

## 👤 Author

<div align="center">

**Ashik Islam**

[![GitHub](https://img.shields.io/badge/GitHub-ASHiK--0007-181717?style=flat-square&logo=github)](https://github.com/ASHiK-0007)
[![Email](https://img.shields.io/badge/Email-ashikislampvt%40gmail.com-D14836?style=flat-square&logo=gmail&logoColor=white)](mailto:ashikislampvt@gmail.com)

*Web Development Lab Course — Final Project — 10th Semester*

</div>

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

**Made with ❤️ by Ashik Islam**

⭐ Star this repo if you find it helpful!

</div>
