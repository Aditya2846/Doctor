# Doctor Appointment System - Usage Guide

This project is divided into two main parts: `backend` and `frontend`. Follow the steps below to get everything running.

## 1. Backend Setup
1. Open a terminal and navigate to the `backend` folder:
   ```powershell
   cd backend
   ```
2. (Optional) If you haven't installed dependencies yet, run:
   ```powershell
   npm install
   ```
3. Start the server:
   ```powershell
   node index.js
   ```
   The backend will be running at `http://localhost:5000`.

## 2. Frontend Setup
1. Open a **new terminal** (keep the backend terminal running).
2. Navigate to the `frontend` folder:
   ```powershell
   cd frontend
   ```
3. (Optional) If you haven't installed dependencies yet, run:
   ```powershell
   npm install
   ```
4. Start the development server:
   ```powershell
   npm run dev
   ```
   The frontend will be running at `http://localhost:5173`.

## 3. Initial Data
Use these credentials to log in as a doctor:
- **Email**: `john.smith@example.com`
- **Password**: `password123`

To seed more doctors, you can run `node seed.js` inside the `backend` folder.
