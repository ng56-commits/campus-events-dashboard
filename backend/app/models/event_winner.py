import uuid
from sqlalchemy import Column, String, Integer, ForeignKey, TIMESTAMP, func, UniqueConstraint, CheckConstraint
from sqlalchemy.dialects.postgresql import UUID
from app.database.base import Base


class EventWinner(Base):
    __tablename__ = "event_winners"
    __table_args__ = (
        UniqueConstraint("event_id", "position", name="uq_winner_position_per_event"),
        CheckConstraint("user_id IS NOT NULL OR team_id IS NOT NULL", name="ck_winner_has_user_or_team"),
    )

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    event_id = Column(UUID(as_uuid=True), ForeignKey("events.id", ondelete="CASCADE"), nullable=False, index=True)
    position = Column(Integer, nullable=False)  # 1 = first place, 2 = second, etc.

    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=True)
    team_id = Column(UUID(as_uuid=True), ForeignKey("teams.id"), nullable=True)

    prize_description = Column(String, nullable=True)
    created_at = Column(TIMESTAMP(timezone=True), server_default=func.now())