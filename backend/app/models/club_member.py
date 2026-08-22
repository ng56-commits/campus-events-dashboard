import uuid
from sqlalchemy import Column, String, ForeignKey, TIMESTAMP, func, UniqueConstraint
from sqlalchemy.dialects.postgresql import UUID
from app.database.base import Base

class ClubMember(Base):
    __tablename__ = 'club_members'
    __table_args__ = (
        UniqueConstraint('club_id', "user_id", name='uq_club_member'),
    )
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    club_id = Column(UUID(as_uuid=True), ForeignKey('clubs.id', ondelete='CASCADE'), nullable=False)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete='CASCADE'), nullable=False)
    club_role = Column(String, nullable=False, default="MEMBER")
    joined_at = Column(TIMESTAMP(timezone=True), server_default=func.now())
