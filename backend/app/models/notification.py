import uuid
import enum
from sqlalchemy import Column, String, Boolean, ForeignKey, TIMESTAMP, Enum, func
from sqlalchemy.dialects.postgresql import UUID
from app.database.base import Base


class NotificationType(str, enum.Enum):
    REGISTRATION_CONFIRMED = "REGISTRATION_CONFIRMED"
    EVENT_REMINDER = "EVENT_REMINDER"
    DEADLINE_REMINDER = "DEADLINE_REMINDER"
    EVENT_APPROVED = "EVENT_APPROVED"
    EVENT_REJECTED = "EVENT_REJECTED"


class Notification(Base):
    __tablename__ = "notifications"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)

    type = Column(Enum(NotificationType), nullable=False)
    title = Column(String, nullable=False)
    message = Column(String, nullable=True)
    related_event_id = Column(UUID(as_uuid=True), ForeignKey("events.id", ondelete="CASCADE"), nullable=True)

    is_read = Column(Boolean, default=False, nullable=False, index=True)
    created_at = Column(TIMESTAMP(timezone=True), server_default=func.now())