from datetime import date, datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


def to_camel(value: str) -> str:
    parts = value.split("_")
    return parts[0] + "".join(part.capitalize() for part in parts[1:])


class ApiModel(BaseModel):
    model_config = ConfigDict(from_attributes=True, alias_generator=to_camel, populate_by_name=True)


GuidelineStatus = Literal["draft", "in_review", "needs_changes", "published", "archived"]


class GuidelineVersionOut(ApiModel):
    id: str
    version_label: str
    original_filename: str
    content_type: str
    file_size: int
    sha256: str
    status: GuidelineStatus
    notes: str
    reviewer: str | None
    uploaded_by: str
    uploaded_at: datetime
    submitted_at: datetime | None
    reviewed_at: datetime | None
    published_at: datetime | None


class GuidelineOut(ApiModel):
    id: str
    title: str
    programme: str
    thesis_type: str
    language: str
    regulation_year: int
    effective_from: date | None
    owner: str
    description: str
    current_status: GuidelineStatus
    created_at: datetime
    updated_at: datetime
    versions: list[GuidelineVersionOut]


class GuidelineList(ApiModel):
    items: list[GuidelineOut]
    total: int


class AuditEventOut(ApiModel):
    id: str
    action: str
    entity_type: str
    entity_id: str
    entity_label: str
    actor: str
    detail: str
    created_at: datetime


class AuditEventList(ApiModel):
    items: list[AuditEventOut]


class DashboardSummary(ApiModel):
    active_guidelines: int
    drafts: int
    awaiting_review: int
    published_this_year: int
    recent_guidelines: list[GuidelineOut]


class StatusUpdate(ApiModel):
    status: GuidelineStatus
    actor: str = Field(default="Administrator", min_length=2, max_length=120)


class GuidelineUpdate(ApiModel):
    title: str | None = Field(default=None, min_length=5, max_length=180)
    owner: str | None = Field(default=None, min_length=2, max_length=120)
    description: str | None = Field(default=None, max_length=2000)
    effective_from: date | None = None


class VersionUpdate(ApiModel):
    reviewer: str | None = Field(default=None, max_length=120)
    notes: str | None = Field(default=None, max_length=2000)

