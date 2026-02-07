from datetime import date, datetime
from typing import Optional

from pydantic import BaseModel


# --- Habit schemas ---

class HabitCreate(BaseModel):
    name: str
    frequency: str = "daily"
    color: str = "#6366f1"


class HabitUpdate(BaseModel):
    name: Optional[str] = None
    frequency: Optional[str] = None
    color: Optional[str] = None
    is_active: Optional[bool] = None


class HabitRead(BaseModel):
    id: int
    name: str
    frequency: str
    color: str
    is_active: bool
    created_at: datetime
    updated_at: datetime


# --- Completion schemas ---

class CompletionCreate(BaseModel):
    habit_id: int
    completed_date: date


class CompletionRead(BaseModel):
    id: int
    habit_id: int
    completed_date: date
    created_at: datetime
