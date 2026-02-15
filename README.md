# MiniShop | Premium Marketplace with Automated Sync

A dummy shopping application featuring a **Flask** backend and a **React** frontend. The application simulates a small marketplace where data is updated periodically via a background worker (mimicking a cron job).

## ✨ Features
- **Rich UI**: High-end dark mode aesthetics with glassmorphism and smooth animations.
- **Automated Sync**: A background worker in the Flask app updates prices and stock levels every minute.
- **Real-time Polling**: The frontend polls the API to reflect background updates without page refreshes.
- **Proxy Configuration**: Seamlessly handles API requests through Vite's proxy.

## 🚀 Setup Instructions

### 1. Backend (Flask)
1. Navigate to the `backend` directory.
2. (Optional) Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run the backend:
   ```bash
   python app.py
   ```
   The backend will start at `http://localhost:5000`.

### 2. Frontend (React + Vite)
1. Navigate to the `frontend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the frontend:
   ```bash
   npm run dev
   ```
   The frontend will start at `http://localhost:5173`. Any requests to `/api/*` will be proxied to the backend.

## 🏗️ Technical Details
- **APScheduler**: Used in the backend to manage the interval-based "cron" tasks.
- **Framer Motion**: Handles smooth entry/exit animations for product cards.
- **Lucide React**: Provides clean, modern iconography.
- **Vite Proxy**: Configured in `vite.config.js` to avoid CORS issues during development.
