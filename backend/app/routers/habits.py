from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select

from app.database import get_session
from app.models import Habit
from app.schemas import HabitCreate, HabitRead, HabitUpdate

router = APIRouter(tags=["habits"])


@router.get("/habits", response_model=list[HabitRead])
def list_habits(session: Session = Depends(get_session)):
    habits = session.exec(
        select(Habit).where(Habit.is_active == True).order_by(Habit.created_at)
    ).all()
    return habits


@router.post("/habits", response_model=HabitRead, status_code=201)
def create_habit(data: HabitCreate, session: Session = Depends(get_session)):
    habit = Habit(**data.model_dump())
    session.add(habit)
    session.commit()
    session.refresh(habit)
    return habit


@router.patch("/habits/{habit_id}", response_model=HabitRead)
def update_habit(
    habit_id: int, data: HabitUpdate, session: Session = Depends(get_session)
):
    habit = session.get(Habit, habit_id)
    if not habit:
        raise HTTPException(status_code=404, detail="Habit not found")
    update_data = data.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(habit, key, value)
    habit.updated_at = datetime.utcnow()
    session.add(habit)
    session.commit()
    session.refresh(habit)
    return habit


@router.delete("/habits/{habit_id}", status_code=204)
def delete_habit(habit_id: int, session: Session = Depends(get_session)):
    habit = session.get(Habit, habit_id)
    if not habit:
        raise HTTPException(status_code=404, detail="Habit not found")
    session.delete(habit)
    session.commit()
