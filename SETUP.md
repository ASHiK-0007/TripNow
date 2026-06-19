# 🔧 TripNow - Quick Setup Guide

This guide will help you get TripNow up and running on your local machine in minutes.

## ⚡ Quick Start (5 Minutes)

### Step 1: Database Setup (2 minutes)

1. **Start XAMPP**
   - Open XAMPP Control Panel
   - Start **Apache** and **MySQL**

2. **Create Database**
   - Open browser and go to: `http://localhost/phpmyadmin`
   - Click "New" to create a new database
   - Name it: `tripnow_db`
   - Click "Create"

3. **Import Database**
   - Select `tripnow_db` from the left sidebar
   - Click "Import" tab
   - Click "Choose File" and select `tripnow.sql` from the project root
   - Click "Go" at the bottom
   - Wait for success message ✅

### Step 2: Backend Setup (1 minute)

1. **Open Terminal/Command Prompt** in the project folder

2. **Navigate to backend**:
   ```bash
   cd backend
   ```

3. **Install dependencies** (if not already installed):
   ```bash
   composer install
   ```

4. **Configure environment**:
   - Open `backend/.env` file in a text editor
   - Update these lines:
   ```env
   DB_DATABASE=tripnow_db
   DB_USERNAME=root
   DB_PASSWORD=
   ```
   (Leave `DB_PASSWORD` empty if you haven't set a MySQL password)

5. **Generate application key** (if not already generated):
   ```bash
   php artisan key:generate
   ```

6. **Start backend server**:
   ```bash
   php artisan serve
   ```
   ✅ Backend running at: `http://localhost:8000`

### Step 3: Frontend Setup (2 minutes)

1. **Open a NEW Terminal/Command Prompt** (keep the backend running)

2. **Navigate to frontend**:
   ```bash
   cd frontend
   ```

3. **Install dependencies** (if not already installed):
   ```bash
   npm install
   ```

4. **Start frontend server**:
   ```bash
   npm run dev
   ```
   ✅ Frontend running at: `http://localhost:5173`

### Step 4: Access the Application

Open your browser and visit:
- **Main Application**: http://localhost:5173
- **Backend API**: http://localhost:8000/api

---

## 🔍 Troubleshooting

### Backend Issues

**Problem**: `composer: command not found`
- **Solution**: Install Composer from https://getcomposer.org/

**Problem**: `php artisan serve` fails
- **Solution**: Make sure PHP is installed and added to PATH
- Check PHP version: `php -v` (should be 8.1 or higher)

**Problem**: Database connection error
- **Solution**: 
  - Verify MySQL is running in XAMPP
  - Check database name in `.env` matches the one you created
  - Verify username/password in `.env`

**Problem**: `APP_KEY` not set
- **Solution**: Run `php artisan key:generate`

### Frontend Issues

**Problem**: `npm: command not found`
- **Solution**: Install Node.js from https://nodejs.org/

**Problem**: Port 5173 already in use
- **Solution**: Kill the process or change port in `vite.config.js`

**Problem**: API connection errors
- **Solution**: Make sure backend is running on `http://localhost:8000`

### Database Issues

**Problem**: SQL import fails
- **Solution**: 
  - Make sure database is empty before importing
  - Check file size limits in phpMyAdmin
  - Try importing via MySQL command line

**Problem**: Tables not showing
- **Solution**: Refresh phpMyAdmin or run migrations:
  ```bash
  cd backend
  php artisan migrate:fresh
  ```

---

## 📋 Default Credentials

If you have imported the seeded database, you may have default accounts installed.

**Admin Account**:
- Email: `admin@tripnow.com`
- Password: (The default password set in the seeder, usually generic)

**Test Driver**:
- Email: `driver@tripnow.com`

> **Note**: Please check the database `users` table or the seed files for specific login details if needed.

⚠️ **Change these passwords immediately in production!**

---

## 🔄 Stopping the Application

1. **Stop Frontend**: Press `Ctrl + C` in the frontend terminal
2. **Stop Backend**: Press `Ctrl + C` in the backend terminal
3. **Stop XAMPP**: Stop Apache and MySQL in XAMPP Control Panel

---

## 📝 Daily Development Workflow

1. Start XAMPP (Apache + MySQL)
2. Open terminal in `backend/` → Run `php artisan serve`
3. Open another terminal in `frontend/` → Run `npm run dev`
4. Start coding! 🚀

---

## 🆘 Still Having Issues?

1. Check that all prerequisites are installed:
   - PHP 8.1+ (`php -v`)
   - Composer (`composer -v`)
   - Node.js 16+ (`node -v`)
   - npm (`npm -v`)

2. Make sure ports are not blocked:
   - Port 8000 (Backend)
   - Port 5173 (Frontend)
   - Port 3306 (MySQL)

3. Check XAMPP:
   - Apache is running (green)
   - MySQL is running (green)

4. Verify file permissions (Linux/Mac):
   ```bash
   chmod -R 775 backend/storage
   chmod -R 775 backend/bootstrap/cache
   ```

---

## 📚 Additional Resources

- Laravel Documentation: https://laravel.com/docs
- React Documentation: https://react.dev
- Vite Documentation: https://vitejs.dev
- Tailwind CSS: https://tailwindcss.com

---

**Need Help?** Contact: jaforhridoy003@gmail.com
