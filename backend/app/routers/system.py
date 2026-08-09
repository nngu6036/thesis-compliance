from datetime import UTC, datetime

from fastapi import APIRouter, Depends
from sqlalchemy import func, select
from sqlalchemy.orm import Session, selectinload

from ..database import get_db
from ..models import AuditEvent, Guideline, GuidelineVersion
from ..schemas import AuditEventList, DashboardSummary

router = APIRouter(tags=["system"])


@router.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@router.get("/summary", response_model=DashboardSummary)
def summary(db: Session = Depends(get_db)) -> DashboardSummary:
    def count(status: str) -> int:
        return db.scalar(
            select(func.count()).select_from(Guideline).where(Guideline.current_status == status)
        ) or 0

    year_start = datetime(datetime.now(UTC).year, 1, 1, tzinfo=UTC)
    published_this_year = db.scalar(
        select(func.count()).select_from(GuidelineVersion).where(GuidelineVersion.published_at >= year_start)
    ) or 0
    recent = db.scalars(
        select(Guideline).options(selectinload(Guideline.versions)).order_by(Guideline.updated_at.desc()).limit(5)
    ).all()
    return DashboardSummary(
        active_guidelines=count("published"),
        drafts=count("draft"),
        awaiting_review=count("in_review"),
        published_this_year=published_this_year,
        recent_guidelines=list(recent),
    )


@router.get("/audit-events", response_model=AuditEventList)
def audit_events(db: Session = Depends(get_db), limit: int = 100) -> AuditEventList:
    safe_limit = min(max(limit, 1), 500)
    rows = db.scalars(select(AuditEvent).order_by(AuditEvent.created_at.desc()).limit(safe_limit)).all()
    return AuditEventList(items=list(rows))
