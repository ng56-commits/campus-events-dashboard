import uuid
import enum
from sqlalchemy import Column, ForeignKey, TIMESTAMP, Enum, func, UniqueConstraint
from sqlalchemy.dialects.postgresql import UUID
from app.database.base import Base


class RegistrationStatus(str, enum.Enum):
    CONFIRMED = "CONFIRMED"
    CANCELLED = "CANCELLED"
    WAITLISTED = "WAITLISTED"


class Registration(Base):
    __tablename__ = "registrations"
    __table_args__ = (
        UniqueConstraint("event_id", "user_id", name="uq_registration_per_event"),
    )

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    event_id = Column(UUID(as_uuid=True), ForeignKey("events.id", ondelete="CASCADE"), nullable=False, index=True)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    team_id = Column(UUID(as_uuid=True), ForeignKey("teams.id", ondelete="CASCADE"), nullable=True)

    status = Column(Enum(RegistrationStatus), nullable=False, default=RegistrationStatus.CONFIRMED)
    registered_at = Column(TIMESTAMP(timezone=True), server_default=func.now())