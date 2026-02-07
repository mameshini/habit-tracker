# Habit Tracker

A full-stack web app for tracking daily habits. Built with Next.js and FastAPI.

## Tech Stack

- **Frontend**: Next.js (App Router), TypeScript, Tailwind CSS
- **Backend**: Python FastAPI, SQLModel, SQLite

## Getting Started

### Backend

```bash
cd backend
python3 -m venv venv && source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

API docs available at http://localhost:8000/docs

### Frontend

```bash
cd frontend
npm install
npm run dev
```

App runs at http://localhost:3000

## Features

- Create, edit, and delete habits with custom colors and frequencies
- Weekly grid view with clickable day toggles
- Navigate between weeks (previous/next)
- Optimistic UI updates for instant feedback
- Timezone-aware date handling
