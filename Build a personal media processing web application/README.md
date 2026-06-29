# Personal Media Processing Web Application

A clean, modern, and modular web application for analyzing and processing media URLs.
It features a Next.js (React) frontend with a beautiful dark mode UI, and a Python FastAPI backend with an asynchronous task queue.

## Features

- **Modern UI**: Built with Tailwind CSS, featuring glassmorphism, animations, and a sleek dark theme.
- **Asynchronous Processing**: Non-blocking background task queue on the backend.
- **Modular Handlers**: Easy-to-extend Python backend to support various media sources (YouTube, Twitter, generic, etc).
- **Real-time Status**: Frontend polls backend for live progress updates.

## Project Structure

- `/frontend`: Next.js web application.
- `/backend`: Python FastAPI server.

## Local Setup

### 1. Backend

1. Navigate to the backend directory: `cd backend`
2. Create a virtual environment: `python -m venv venv`
3. Activate the virtual environment:
   - Windows: `venv\Scripts\activate`
   - Mac/Linux: `source venv/bin/activate`
4. Install dependencies: `pip install -r requirements.txt`
5. Run the server: `uvicorn app.main:app --reload --port 8000`

### 2. Frontend

1. Ensure you have Node.js installed.
2. Navigate to the frontend directory: `cd frontend`
3. Install dependencies: `npm install`
4. Run the development server: `npm run dev`
5. Open `http://localhost:3000` in your browser.

## Deployment Guide

### GitHub Upload

1. Initialize git at the root of the project: `git init`
2. Add all files: `git add .`
3. Commit: `git commit -m "Initial commit"`
4. Create a repository on GitHub.
5. Link it and push:
   ```bash
   git remote add origin https://github.com/yourusername/your-repo-name.git
   git branch -M main
   git push -u origin main
   ```

### Deploying to Render.com

Render is an excellent platform for deploying this stack.

#### Deploying the Backend (Web Service)
1. In Render dashboard, click **New +** and select **Web Service**.
2. Connect your GitHub repository.
3. Configure the service:
   - **Name**: `media-processing-backend`
   - **Root Directory**: `backend`
   - **Environment**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
4. Deploy!

#### Deploying the Frontend (Static Site / Node)
Render can deploy Next.js apps natively.
1. In Render dashboard, click **New +** and select **Web Service**.
2. Connect your GitHub repository.
3. Configure the service:
   - **Name**: `media-processing-frontend`
   - **Root Directory**: `frontend`
   - **Environment**: `Node`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm run start`
4. Add Environment Variable:
   - `NEXT_PUBLIC_API_URL` = `URL_OF_YOUR_RENDER_BACKEND` (Important: you will need to update `frontend/src/app/page.tsx` and `ProgressStatus.tsx` to use this environment variable instead of hardcoded `http://localhost:8000`).
5. Deploy!

## Extending the Application

To add support for specific websites:
1. Create a new handler in `backend/app/handlers/` (e.g., `youtube.py`) inheriting from `BaseHandler`.
2. Implement `can_handle`, `extract_metadata`, and `process_media`.
3. Register it in `backend/app/main.py` inside `get_handler_for_url`.
