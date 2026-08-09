from sqlalchemy.orm import Session

from .models import AuditEvent


def record_event(
    db: Session,
    *,
    action: str,
    entity_type: str,
    entity_id: str,
    entity_label: str,
    actor: str,
    detail: str,
) -> AuditEvent:
    event = AuditEvent(
        action=action,
        entity_type=entity_type,
        entity_id=entity_id,
        entity_label=entity_label,
        actor=actor,
        detail=detail,
    )
    db.add(event)
    return event

