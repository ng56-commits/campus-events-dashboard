import uuid
import enum
from sqlalchemy import Column, String, Enum, TIMESTAMP, func
from sqlalchemy.dialects.postgresql import UUID
from app.database.base import Base

class UserRole(str, enum.Enum):
    STUDENT = "STUDENT"
    CLUB_ADMIN = "CLUB_ADMIN"
    ADMIN = "ADMIN"

class User(Base):
    __tablename__ = "users"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    full_name = Column(String, nullable=False)
    email = Column(String, unique=True, nullable=False, index=True)
    hashed_password = Column(String, nullable=False)
    role = Column(Enum(UserRole), nullable=False, default=UserRole.STUDENT)
    avatar_url = Column(String, nullable=True)
    created_at = Column(TIMESTAMP(timezone=True), server_default=func.now())
    updated_at = Column(TIMESTAMP(timezone=True), server_default=func.now(), onupdate=func.now())
