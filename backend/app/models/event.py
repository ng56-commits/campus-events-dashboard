import uuid
import enum
from sqlalchemy import (
    Column, String, Integer, Boolean, TIMESTAMP, ForeignKey,
    Enum, CheckConstraint, func
)

from sqlalchemy.dialects.postgresql import UUID
from app.database.base import Base

class EventStatus(str, enum.Enum):
    DRAFT = 'DRAFT'
    PENDING_APPROVAL = 'PENDING_APPROVAL'
    APPROVED = 'APPROVED'
    UPCOMING = 'UPCOMING'
    LIVE = 'LIVE'
    COMPLETED = 'COMPLETED'
    ARCHIVED = 'ARCHIVED'

class Event(Base):
    __tablename__ = "events"
    __table_args__ = (
        CheckConstraint('end_time > start_time', name='ck_event_end_after_start'),
        CheckConstraint('registration_deadline <= start_time', name='ck_event_deadline_before_start'),
        CheckConstraint(
            "max_team_size IS NULL OR min_team_size IS NULL OR max_team_size >= min_team_size",
            name='ck_event_team_size_valid'
        ),
    )

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    club_id = Column(UUID(as_uuid=True), ForeignKey('clubs.id', ondelete='CASCADE'), nullable=False, index=True)

    title = Column(String, nullable=False)
    description = Column(String, nullable=True)
    venue =Column(String, nullable=True)
    poster_url = Column(String, nullable=True)

    start_time = Column(TIMESTAMP(timezone=True), nullable=False, index=True)
    end_time = Column(TIMESTAMP(timezone=True), nullable=False)
    registration_deadline = Column(TIMESTAMP(timezone=True), nullable=False)

    max_participants = Column(Integer, nullable=True)
    allow_team_registration = Column(Boolean, default=False, nullable=False)
    min_team_size = Column(Integer, nullable=True)
    max_team_size = Column(Integer, nullable=True)

    status = Column(Enum(EventStatus), nullable=False, default=EventStatus.DRAFT, index=True)
    is_featured = Column(Boolean, default=False, nullable=False)
    featured_at = Column(TIMESTAMP(timezone=True), nullable=True)
    view_count = Column(Integer, default=0, nullable=False)

    created_by = Column(UUID(as_uuid=True), ForeignKey('users.id'), nullable=False)
    rejection_reason = Column(String, nullable=True)

    created_at = Column(TIMESTAMP(timezone=True), server_default=func.now())
    updated_at = Column(TIMESTAMP(timezone=True), server_default=func.now(), onupdate=func.now())
    