from sqlalchemy import Column, String, Integer, JSON, DateTime, ForeignKey, Float, Text, Boolean
from sqlalchemy.orm import declarative_base, relationship
from datetime import datetime
import uuid

Base = declarative_base()

class User(Base):
    __tablename__ = "users"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    name = Column(String, nullable=False)
    email = Column(String, unique=True, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    preferences = relationship("UserPreferenceModel", back_populates="user", uselist=False)

class UserPreferenceModel(Base):
    __tablename__ = "user_preferences"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String, ForeignKey("users.id"), unique=True)
    
    dietary_restrictions = Column(JSON, default=list)  # Stored as JSON array
    interests = Column(JSON, default=list)
    accessibility_needs = Column(JSON, default=list)
    preferred_cuisines = Column(JSON, default=list)
    learning_style = Column(String, nullable=True)
    
    user = relationship("User", back_populates="preferences")

class UserFeedbackModel(Base):
    __tablename__ = "user_feedback"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    decision_id = Column(String, nullable=False)
    user_id = Column(String, ForeignKey("users.id"), nullable=True)
    rating = Column(Integer, nullable=False)  # e.g. 1 to 5
    comments = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

class CandidateCache(Base):
    __tablename__ = "candidate_cache"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    category = Column(String, index=True, nullable=False)
    data = Column(JSON, nullable=False) # JSON representation of Candidate
    created_at = Column(DateTime, default=datetime.utcnow)
    expires_at = Column(DateTime, nullable=True)
