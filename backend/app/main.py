from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.trustedhost import TrustedHostMiddleware
from app.core.config import settings
from app.database.session import engine
from app.models.base import Base

# Import all models so SQLAlchemy knows about them
from app.models.user import User
from app.models.destination import *
from app.models.dashboard import *
from app.models.trip import Trip, TripPreference, TripMember, ItineraryItem
from app.models.wishlist import Wishlist

# Create all database tables
Base.metadata.create_all(bind=engine)


from app.core.logging import setup_logging
from app.api.endpoints import auth, destinations, dashboard, planner, wishlist
from app.middleware.rate_limit import RateLimitMiddleware
import os

# Initialize structured logging configurations
setup_logging(environment=os.getenv("ENVIRONMENT", "development"))

app = FastAPI(
    title=settings.PROJECT_NAME,
    description="WanderWise AI-powered Travel Companion API backend service.",
    version="0.1.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# 1. Trusted Host Security Middleware
# Adjust hosts for staging/production environments accordingly
app.add_middleware(
    TrustedHostMiddleware,
    allowed_hosts=["localhost", "127.0.0.1", "*.render.com", "*.railway.app"]
)

# 2. CORS Policy Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=[str(origin) for origin in settings.BACKEND_CORS_ORIGINS],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 3. Custom Rate Limiting Security Middleware
app.add_middleware(
    RateLimitMiddleware,
    global_limit=100,
    global_window=60
)


# Include api routers
app.include_router(auth.router, prefix=f"{settings.API_V1_STR}/auth", tags=["Authentication"])
app.include_router(destinations.router, prefix=f"{settings.API_V1_STR}/destinations", tags=["Destinations"])
app.include_router(dashboard.router, prefix=f"{settings.API_V1_STR}/dashboard", tags=["Dashboard"])
app.include_router(planner.router, prefix=f"{settings.API_V1_STR}/planner", tags=["Planner"])
app.include_router(wishlist.router, prefix=f"{settings.API_V1_STR}/wishlist", tags=["Wishlist"])


@app.get("/", tags=["Status Check"])
def read_root():
    """Health check status endpoint verifying backend server is up and responsive."""
    return {
        "status": "online",
        "service": settings.PROJECT_NAME,
        "message": "WanderWise API service is up and running. Ready for travel route processing."
    }
