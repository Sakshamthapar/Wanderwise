# WanderWise Security Blueprint

Security controls, validations, and mechanisms designed to protect WanderWise resources.

## 1. Secrets Isolation
- **Paid APIs**: Paid credentials (OpenAI, Maps, OpenWeather) are isolated inside the backend environment configurations.
- **Frontend Block**: The frontend is forbidden from calling external APIs directly. All requests pass through the backend wrapper, which acts as a gateway and verifies permissions.

## 2. Authentication and Authorization
- **Passwords**: Hashed with bcrypt algorithms via passlib context before saving to DB.
- **JWT (JSON Web Tokens)**: Encoded/decoded using secret keys. Expiration defaults to 30 minutes, encouraging token rotation.

## 3. Input Validation and Sanitization
- **Backend Validation**: Every incoming payload is validated using strong type-safety rules and Pydantic models.
- **FastAPI HTTP errors**: Invalid types automatically throw schema exceptions (422 Unprocessable Entity).

## 4. Middleware Controls
- **CORS**: Configured in FastAPI to allow requests only from authorized frontends.
- **TrustedHost**: Ensures uvicorn rejects HTTP requests carrying spoofed headers.
- **RateLimiting**: Restricts requests globally (100reqs/min) and enforces tighter limits (5reqs/min) on heavy endpoints (login, registration, trip generators).
