# Habit Tracker — Requirements

## Original Prompt

> Build a full-stack SaaS app for habit tracking. HabitTracker — a web app that helps users to track habits.

## Tech Stack
- Frontend: React/Next.js
- Backend: Python FastAPI
- Database: SQLite (with option for AWS RDS)
- Deployment: Vercel
- Structure: Monorepo (`/frontend` + `/backend`)

## Core Features (MVP)
1. **Add a habit** — User can add a habit with a name and frequency (daily, weekly, monthly)
2. **Display habits** — Display all added habits in a list
3. **Track completion** — Track completion by checking off daily progress
4. **Persist data** — Save habits in a local database (SQLite)

## MVP Scope
- No authentication (single-user mode)
- No deployment configuration yet
- Focus on core habit tracking functionality

## Future Considerations
- User authentication (email/password, OAuth)
- Migration from SQLite to PostgreSQL/AWS RDS
- Vercel deployment for frontend
- Multi-user support (SaaS)
