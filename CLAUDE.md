# Habit Tracker — Project Guide

## Overview
HabitTracker is a full-stack SaaS web app that helps users track daily habits. Monorepo with a Next.js frontend and Python FastAPI backend.

## Tech Stack
- **Frontend**: Next.js (App Router) + TypeScript + Tailwind CSS
- **Backend**: Python FastAPI + SQLModel + SQLite
- **Structure**: `/frontend` (Next.js) and `/backend` (FastAPI)

## Development

### Backend
```bash
cd backend && source venv/bin/activate
uvicorn app.main:app --reload --port 8000
```
- API docs: http://localhost:8000/docs
- Database: SQLite at `backend/data/habits.db`

### Frontend
```bash
cd frontend && npm run dev
```
- Runs on http://localhost:3000
- API base URL configured in `frontend/.env.local`

## Architecture Decisions
- **No auth for MVP** — single-user mode, auth will be added later
- **SQLModel** for ORM — combines SQLAlchemy + Pydantic, easy migration to PostgreSQL
- **Separate Pydantic schemas** from SQLModel table models for API request/response control
- **Optimistic UI** for completion toggles — toggle immediately, revert on error
- **Server components** for initial data fetch, client components for interactivity

## Conventions
- Backend follows FastAPI router pattern with `/api` prefix
- Frontend uses Next.js App Router with `src/` directory
- All dates use `YYYY-MM-DD` format, no timezone conversion needed
- Use `AskUserQuestion` to clarify requirements before building each feature
