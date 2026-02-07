from datetime import date

from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select

from app.database import get_session
from app.models import HabitCompletion
from app.schemas import CompletionCreate, CompletionRead

router = APIRouter(tags=["completions"])


@router.get("/completions", response_model=list[CompletionRead])
def list_completions(
    start_date: date,
    end_date: date,
    session: Session = Depends(get_session),
):
    completions = session.exec(
        select(HabitCompletion)
        .where(HabitCompletion.completed_date >= start_date)
        .where(HabitCompletion.completed_date <= end_date)
    ).all()
    return completions


@router.post("/completions", response_model=CompletionRead, status_code=201)
def create_completion(
    data: CompletionCreate, session: Session = Depends(get_session)
):
    # Check for existing completion (unique constraint)
    existing = session.exec(
        select(HabitCompletion)
        .where(HabitCompletion.habit_id == data.habit_id)
        .where(HabitCompletion.completed_date == data.completed_date)
    ).first()
    if existing:
        return existing

    completion = HabitCompletion(**data.model_dump())
    session.add(completion)
    session.commit()
    session.refresh(completion)
    return completion


@router.delete("/completions/{completion_id}", status_code=204)
def delete_completion(
    completion_id: int, session: Session = Depends(get_session)
):
    completion = session.get(HabitCompletion, completion_id)
    if not completion:
        raise HTTPException(status_code=404, detail="Completion not found")
    session.delete(completion)
    session.commit()
