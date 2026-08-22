import uuid
from sqlalchemy import Column, String, ForeignKey, TIMESTAMP, func
from sqlalchemy.dialects.postgresql import UUID
from app.database.base import Base


class AdminAction(Base):
    __tablename__ = "admin_actions"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    admin_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False, index=True)
    action_type = Column(String, nullable=False)  # e.g. "EVENT_APPROVED", "EVENT_REJECTED", "EVENT_FEATURED"
    target_event_id = Column(UUID(as_uuid=True), ForeignKey("events.id"), nullable=True)
    reason = Column(String, nullable=True)
    created_at = Column(TIMESTAMP(timezone=True), server_default=func.now())