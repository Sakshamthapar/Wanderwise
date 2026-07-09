from datetime import timedelta
from typing import Any
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from jose import jwt, JWTError
from sqlalchemy.orm import Session

from app.core import security
from app.core.config import settings
from app.database.session import get_db
from app.models.user import User
from app.schemas.user import UserCreate, UserOut, Token, TokenPayload
from app.schemas.auth import ForgotPasswordRequest, ResetPasswordRequest

router = APIRouter()

# Configure oauth2 flow setup
oauth2_scheme = OAuth2PasswordBearer(
    tokenUrl=f"{settings.API_V1_STR}/auth/login"
)


def get_current_user(
    db: Session = Depends(get_db), token: str = Depends(oauth2_scheme)
) -> User:
    """Dependency verifying access token and returning current database user profile."""
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(
            token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM]
        )
        username: str = payload.get("sub")
        if username is None:
            raise credentials_exception
        token_data = TokenPayload(sub=username)
    except JWTError:
        raise credentials_exception
        
    user = db.query(User).filter(User.username == token_data.sub).first()
    if user is None:
        raise credentials_exception
    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Inactive user session"
        )
    return user


@router.post("/register", response_model=UserOut, status_code=status.HTTP_201_CREATED)
def register_user(user_in: UserCreate, db: Session = Depends(get_db)) -> Any:
    """Registers a new user inside the database, hashes passwords and ensures uniqueness."""
    # Check if username or email already exists
    user_by_username = db.query(User).filter(User.username == user_in.username).first()
    if user_by_username:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="A user with this username already exists in the system."
        )
        
    user_by_email = db.query(User).filter(User.email == user_in.email).first()
    if user_by_email:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="A user with this email address already exists in the system."
        )
        
    # Create new database user record
    hashed_pwd = security.get_password_hash(user_in.password)
    db_user = User(
        username=user_in.username,
        email=user_in.email,
        hashed_password=hashed_pwd
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user


@router.post("/login", response_model=Token)
def login_access_token(
    db: Session = Depends(get_db),
    form_data: OAuth2PasswordRequestForm = Depends()
) -> Any:
    """OAuth2 compatible token request login flow returning access JWT token."""
    # Try logging in via username or email
    user = db.query(User).filter(User.username == form_data.username).first()
    if not user:
        # Fallback check if username matches email input
        user = db.query(User).filter(User.email == form_data.username).first()
        
    if not user or not security.verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Incorrect username/email or password"
        )
    elif not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Inactive user account"
        )
        
    access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    return {
        "access_token": security.create_access_token(
            user.username, expires_delta=access_token_expires
        ),
        "token_type": "bearer",
    }


@router.get("/me", response_model=UserOut)
def read_user_me(current_user: User = Depends(get_current_user)) -> Any:
    """Retrieves current user details dynamically based on bearer tokens."""
    return current_user


@router.post("/forgot-password", status_code=status.HTTP_200_OK)
def forgot_password(payload: ForgotPasswordRequest, db: Session = Depends(get_db)) -> Any:
    """Sends a password recovery reset link email (mock logs in local workspace dev)."""
    user = db.query(User).filter(User.email == payload.email).first()
    if not user:
        # Avoid user enumeration attacks: return 200 even if email not found
        return {"message": "Recovery email sent successfully if the user account exists."}
    
    # Mock generating a reset token
    reset_token = security.create_access_token(user.username, expires_delta=timedelta(minutes=15))
    # Log reset token internally in development settings
    import logging
    logging.getLogger("WanderWise").info(
        f"Password recovery requested for {payload.email}. Reset URL: http://localhost:3000/reset-password?token={reset_token}"
    )
    return {"message": "Recovery email sent successfully if the user account exists."}


@router.post("/reset-password", status_code=status.HTTP_200_OK)
def reset_password(payload: ResetPasswordRequest, db: Session = Depends(get_db)) -> Any:
    """Resets the user password after verifying JWT reset token claims."""
    credentials_exception = HTTPException(
        status_code=status.HTTP_400_BAD_REQUEST,
        detail="Invalid or expired reset token details."
    )
    try:
        claims = jwt.decode(
            payload.token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM]
        )
        username: str = claims.get("sub")
        if username is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception

    user = db.query(User).filter(User.username == username).first()
    if not user:
        raise credentials_exception
        
    user.hashed_password = security.get_password_hash(payload.new_password)
    db.add(user)
    db.commit()
    return {"message": "Password successfully updated."}


@router.get("/verify-email", status_code=status.HTTP_200_OK)
def verify_email(token: str, db: Session = Depends(get_db)) -> Any:
    """Verifies user email (mock activation sequence in local workspace dev)."""
    try:
        claims = jwt.decode(
            token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM]
        )
        username: str = claims.get("sub")
        if username is None:
            raise HTTPException(status_code=400, detail="Invalid token claims.")
    except JWTError:
        raise HTTPException(status_code=400, detail="Expired or corrupted email verification token.")

    user = db.query(User).filter(User.username == username).first()
    if not user:
        raise HTTPException(status_code=404, detail="User profile not found.")
        
    # Mark user as verified or active
    user.is_active = True
    db.add(user)
    db.commit()
    return {"message": "Email address successfully verified. Account is now active."}
