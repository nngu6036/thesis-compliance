from datetime import UTC, date, datetime
from pathlib import Path

from fastapi import APIRouter, Depends, File, Form, HTTPException, Query, UploadFile, status
from fastapi.responses import FileResponse
from sqlalchemy import or_, select
from sqlalchemy.orm import Session, selectinload

from ..audit import record_event
from ..config import get_settings
from ..database import get_db
from ..file_storage import resolve_stored_file, store_upload
from ..models import Guideline, GuidelineVersion
from ..schemas import GuidelineList, GuidelineOut, GuidelineUpdate, StatusUpdate, VersionUpdate

router = APIRouter(tags=["guidelines"])
settings = get_settings()
TRANSITIONS: dict[str, set[str]] = {
    "draft": {"in_review"},
    "in_review": {"needs_changes", "published"},
    "needs_changes": {"draft", "in_review"},
    "published": {"archived"},
    "archived": set(),
}


def guideline_query():
    return select(Guideline).options(selectinload(Guideline.versions))


def get_guideline_or_404(db: Session, guideline_id: str) -> Guideline:
    guideline = db.scalar(guideline_query().where(Guideline.id == guideline_id))
    if not guideline:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Guideline not found.")
    return guideline


@router.get("/guidelines", response_model=GuidelineList)
def list_guidelines(
    db: Session = Depends(get_db),
    search: str = Query(default="", max_length=180),
    status_filter: str = Query(default="", alias="status", max_length=30),
    programme: str = Query(default="", max_length=120),
) -> GuidelineList:
    query = guideline_query()
    if search.strip():
        term = f"%{search.strip()}%"
        query = query.where(or_(Guideline.title.ilike(term), Guideline.programme.ilike(term), Guideline.owner.ilike(term)))
    if status_filter:
        query = query.where(Guideline.current_status == status_filter)
    if programme:
        query = query.where(Guideline.programme == programme)
    rows = db.scalars(query.order_by(Guideline.updated_at.desc())).all()
    return GuidelineList(items=list(rows), total=len(rows))


@router.get("/guidelines/{guideline_id}", response_model=GuidelineOut)
def get_guideline(guideline_id: str, db: Session = Depends(get_db)) -> Guideline:
    return get_guideline_or_404(db, guideline_id)


@router.post("/guidelines", response_model=GuidelineOut, status_code=status.HTTP_201_CREATED)
async def create_guideline(
    file: UploadFile = File(...),
    title: str = Form(..., min_length=5, max_length=180),
    programme: str = Form(..., min_length=2, max_length=120),
    thesis_type: str = Form(..., alias="thesisType", min_length=2, max_length=120),
    language: str = Form(..., min_length=2, max_length=40),
    regulation_year: int = Form(..., alias="regulationYear", ge=2000, le=2100),
    effective_from: date | None = Form(default=None, alias="effectiveFrom"),
    owner: str = Form(..., min_length=2, max_length=120),
    reviewer: str = Form(..., min_length=2, max_length=120),
    description: str = Form(default="", max_length=2000),
    version_label: str = Form(..., alias="versionLabel", pattern=r"^v?\d+(\.\d+){0,2}$"),
    notes: str = Form(default="", max_length=2000),
    uploaded_by: str = Form(default="Administrator", alias="uploadedBy", max_length=120),
    db: Session = Depends(get_db),
) -> Guideline:
    stored_name, file_size, checksum, content_type = await store_upload(file, settings)
    original_name = Path(file.filename or "guideline").name
    try:
        guideline = Guideline(
            title=title.strip(), programme=programme.strip(), thesis_type=thesis_type.strip(),
            language=language.strip(), regulation_year=regulation_year, effective_from=effective_from,
            owner=owner.strip(), description=description.strip(), current_status="draft",
        )
        version = GuidelineVersion(
            version_label=version_label.strip(), original_filename=original_name, stored_filename=stored_name,
            content_type=content_type, file_size=file_size, sha256=checksum, status="draft", notes=notes.strip(),
            reviewer=reviewer.strip(), uploaded_by=uploaded_by.strip() or "Administrator",
        )
        guideline.versions.append(version)
        db.add(guideline)
        db.flush()
        record_event(db, action="guideline.created", entity_type="guideline", entity_id=guideline.id,
                     entity_label=guideline.title, actor=version.uploaded_by,
                     detail=f"Created draft {version.version_label} from {version.original_filename}.")
        db.commit()
        return get_guideline_or_404(db, guideline.id)
    except Exception:
        (settings.upload_dir / stored_name).unlink(missing_ok=True)
        db.rollback()
        raise


@router.post("/guidelines/{guideline_id}/versions", response_model=GuidelineOut, status_code=status.HTTP_201_CREATED)
async def add_version(
    guideline_id: str,
    file: UploadFile = File(...),
    version_label: str = Form(..., alias="versionLabel", pattern=r"^v?\d+(\.\d+){0,2}$"),
    reviewer: str = Form(..., min_length=2, max_length=120),
    notes: str = Form(default="", max_length=2000),
    uploaded_by: str = Form(default="Administrator", alias="uploadedBy", max_length=120),
    db: Session = Depends(get_db),
) -> Guideline:
    guideline = get_guideline_or_404(db, guideline_id)
    if any(item.version_label.lower() == version_label.lower() for item in guideline.versions):
        raise HTTPException(status.HTTP_409_CONFLICT, "This version label already exists for the guideline.")
    stored_name, file_size, checksum, content_type = await store_upload(file, settings)
    version = GuidelineVersion(
        guideline_id=guideline.id, version_label=version_label, original_filename=Path(file.filename or "guideline").name,
        stored_filename=stored_name, content_type=content_type, file_size=file_size, sha256=checksum,
        status="draft", notes=notes.strip(), reviewer=reviewer.strip(), uploaded_by=uploaded_by.strip() or "Administrator",
    )
    db.add(version)
    guideline.current_status = "draft"
    guideline.updated_at = datetime.now(UTC)
    record_event(db, action="version.created", entity_type="guideline_version", entity_id=version.id,
                 entity_label=f"{guideline.title} · {version.version_label}", actor=version.uploaded_by,
                 detail=f"Added immutable source version {version.original_filename}.")
    db.commit()
    return get_guideline_or_404(db, guideline.id)


@router.patch("/guidelines/{guideline_id}", response_model=GuidelineOut)
def update_guideline(guideline_id: str, payload: GuidelineUpdate, db: Session = Depends(get_db)) -> Guideline:
    guideline = get_guideline_or_404(db, guideline_id)
    for key, value in payload.model_dump(exclude_unset=True).items():
        setattr(guideline, key, value)
    guideline.updated_at = datetime.now(UTC)
    record_event(db, action="guideline.updated", entity_type="guideline", entity_id=guideline.id,
                 entity_label=guideline.title, actor="Administrator", detail="Updated guideline metadata.")
    db.commit()
    return get_guideline_or_404(db, guideline.id)


@router.patch("/versions/{version_id}", response_model=GuidelineOut)
def update_version(version_id: str, payload: VersionUpdate, db: Session = Depends(get_db)) -> Guideline:
    version = db.scalar(select(GuidelineVersion).where(GuidelineVersion.id == version_id))
    if not version:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Guideline version not found.")
    for key, value in payload.model_dump(exclude_unset=True).items():
        setattr(version, key, value)
    version.guideline.updated_at = datetime.now(UTC)
    record_event(db, action="version.updated", entity_type="guideline_version", entity_id=version.id,
                 entity_label=f"{version.guideline.title} · {version.version_label}", actor="Administrator",
                 detail="Updated reviewer or review notes.")
    db.commit()
    return get_guideline_or_404(db, version.guideline_id)


@router.patch("/versions/{version_id}/status", response_model=GuidelineOut)
def update_status(version_id: str, payload: StatusUpdate, db: Session = Depends(get_db)) -> Guideline:
    version = db.scalar(select(GuidelineVersion).options(selectinload(GuidelineVersion.guideline)).where(GuidelineVersion.id == version_id))
    if not version:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Guideline version not found.")
    if payload.status not in TRANSITIONS.get(version.status, set()):
        raise HTTPException(status.HTTP_409_CONFLICT, f"Cannot transition from {version.status} to {payload.status}.")
    if payload.status == "in_review" and not version.reviewer:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_CONTENT, "Assign a reviewer before submitting for review.")
    if payload.status == "published" and version.reviewer == version.uploaded_by:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_CONTENT, "Uploader and approving reviewer must be different people.")

    now = datetime.now(UTC)
    if payload.status == "in_review":
        version.submitted_at = now
    elif payload.status == "needs_changes":
        version.reviewed_at = now
    elif payload.status == "published":
        version.reviewed_at = now
        version.published_at = now
        for sibling in version.guideline.versions:
            if sibling.id != version.id and sibling.status == "published":
                sibling.status = "archived"
    version.status = payload.status
    version.guideline.current_status = payload.status
    version.guideline.updated_at = now
    record_event(db, action=f"guideline.{payload.status}", entity_type="guideline_version", entity_id=version.id,
                 entity_label=f"{version.guideline.title} · {version.version_label}", actor=payload.actor,
                 detail=f"Changed status to {payload.status.replace('_', ' ')}.")
    db.commit()
    return get_guideline_or_404(db, version.guideline_id)


@router.get("/versions/{version_id}/download")
def download_version(version_id: str, db: Session = Depends(get_db)) -> FileResponse:
    version = db.scalar(select(GuidelineVersion).where(GuidelineVersion.id == version_id))
    if not version:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Guideline version not found.")
    path = resolve_stored_file(settings, version.stored_filename)
    return FileResponse(path, media_type=version.content_type, filename=version.original_filename)
