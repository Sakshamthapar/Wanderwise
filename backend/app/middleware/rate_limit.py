import time
from typing import Dict, Tuple
from fastapi import Request, Response, status
from fastapi.responses import JSONResponse
from starlette.middleware.base import BaseHTTPMiddleware, RequestResponseEndpoint


class RateLimiter:
    """In-memory rate limiter using the Token Bucket algorithm.
    
    Can be easily extended to a Redis backend by swapping the self._storage operations.
    """
    
    def __init__(self, requests_limit: int, window_seconds: int):
        self.requests_limit = requests_limit
        self.window_seconds = window_seconds
        # Storage schema: {ip: (tokens_count, last_updated_timestamp)}
        self._storage: Dict[str, Tuple[float, float]] = {}

    def _cleanup_expired(self, now: float) -> None:
        """Cleans up outdated rate limits to prevent memory leaks from inactive IPs."""
        expired_keys = [
            ip for ip, (_, last_update) in self._storage.items()
            if now - last_update > self.window_seconds
        ]
        for ip in expired_keys:
            del self._storage[ip]

    def is_allowed(self, client_ip: str) -> Tuple[bool, int, int]:
        """Checks if requests from client_ip are allowed based on token bucket limits.
        
        Returns:
            Tuple[is_allowed, remaining_tokens, retry_after_seconds]
        """
        now = time.time()
        
        # Periodic cache clean to prevent memory leaks under massive traffic
        if len(self._storage) > 1000:
            self._cleanup_expired(now)
        
        if client_ip not in self._storage:
            self._storage[client_ip] = (float(self.requests_limit), now)
            return True, self.requests_limit - 1, 0

        tokens, last_update = self._storage[client_ip]
        
        # Calculate replenished tokens based on elapsed time
        elapsed = now - last_update
        replenished = elapsed * (self.requests_limit / self.window_seconds)
        
        current_tokens = min(float(self.requests_limit), tokens + replenished)
        
        if current_tokens >= 1.0:
            current_tokens -= 1.0
            self._storage[client_ip] = (current_tokens, now)
            return True, int(current_tokens), 0
        else:
            self._storage[client_ip] = (current_tokens, now)
            # Calculate wait time before a token replenishes
            wait_time = int(max(1.0, (1.0 - current_tokens) / (self.requests_limit / self.window_seconds)))
            return False, 0, wait_time


class RateLimitMiddleware(BaseHTTPMiddleware):
    """ASGI rate-limiting middleware supporting route-specific threshold limits."""

    def __init__(
        self,
        app,
        # Default global request limits: 100 requests per 60 seconds
        global_limit: int = 100,
        global_window: int = 60,
    ):
        super().__init__(app)
        self.global_limiter = RateLimiter(global_limit, global_window)
        
        # Route-specific limiters (e.g. Login, AI generators, Weather)
        self.route_limiters: Dict[str, RateLimiter] = {
            "/api/auth/login": RateLimiter(requests_limit=5, window_seconds=60),       # Limit brute force attempts
            "/api/auth/register": RateLimiter(requests_limit=5, window_seconds=60),    # Limit signups spam
            "/api/trips/generate": RateLimiter(requests_limit=3, window_seconds=60),   # Limit heavy AI usage
            "/api/weather": RateLimiter(requests_limit=10, window_seconds=60),         # Limit weather API hits
        }

    async def dispatch(self, request: Request, call_next: RequestResponseEndpoint) -> Response:
        client_ip = request.client.host if request.client else "unknown"
        path = request.url.path

        # Find matching limiter based on path prefix matching
        limiter = self.global_limiter
        for route_prefix, route_limiter in self.route_limiters.items():
            if path.startswith(route_prefix):
                limiter = route_limiter
                break

        allowed, remaining, retry_after = limiter.is_allowed(client_ip)

        if not allowed:
            return JSONResponse(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                content={
                    "detail": "Rate limit exceeded. Too many requests in a short duration.",
                    "retry_after": retry_after
                },
                headers={
                    "Retry-After": str(retry_after)
                }
            )

        response = await call_next(request)
        
        # Inject rate limit info headers
        response.headers["X-RateLimit-Limit"] = str(limiter.requests_limit)
        response.headers["X-RateLimit-Remaining"] = str(remaining)
        
        return response
