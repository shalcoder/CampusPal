"""
Database Connection Module
Handles PostgreSQL connections using SQLAlchemy + AsyncPG
"""
import os
from typing import AsyncGenerator
from sqlalchemy.ext.asyncio import (
    create_async_engine,
    AsyncSession,
    async_sessionmaker
)
from sqlalchemy.orm import declarative_base
from sqlalchemy import text
import logging

logger = logging.getLogger(__name__)

# Database URL - Using SQLite for local development out-of-the-box
DATABASE_URL = os.getenv('DATABASE_URL', 'sqlite+aiosqlite:///./campus_pal.db')

# Create async engine
engine = create_async_engine(
    DATABASE_URL,
    echo=False,
    connect_args={"check_same_thread": False} # Needed for SQLite + FastAPI
)

# Session factory
AsyncSessionLocal = async_sessionmaker(
    engine,
    class_=AsyncSession,
    expire_on_commit=False
)

# Base for models
Base = declarative_base()


from database.models import Base

async def init_db():
    """Initialize database and create tables"""
    try:
        async with engine.begin() as conn:
            # Create all tables (in a real app, use Alembic migrations)
            await conn.run_sync(Base.metadata.create_all)
        logger.info("Database connection and table creation successful, SQLite initialized")
    except Exception as e:
        logger.error(f"Database initialization failed: {e}")
        raise


async def get_db() -> AsyncGenerator[AsyncSession, None]:
    """Dependency to get database session"""
    async with AsyncSessionLocal() as session:
        try:
            yield session
        finally:
            await session.close()
