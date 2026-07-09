# WanderWise Project Roadmap

Milestones to construct the WanderWise travel ecosystem.

## Phase 1: Architectural Foundation (Current)
- [x] Configure React + Vite + TS + Tailwind frontend.
- [x] Establish FastAPI + SQLAlchemy backend session manager.
- [x] Implement JWT authentication and password hashing.
- [x] scaffold custom rate limiting middleware.
- [x] Organize enterprise directory structure.

## Phase 2: User Profiles & Trip Persistence
- [ ] Set up PostgreSQL database tables using Alembic migrations.
- [ ] Connect auth endpoints to user storage tables.
- [ ] Implement trip schema models to save and share custom itineraries.
- [ ] Build profile UI dashboard matching glassmorphic design languages.

## Phase 3: External Services Integrations
- [ ] Integrate **OpenWeather API** with route-specific weather predictions.
- [ ] Connect **Google Maps API** for local attractions lookup and geocoding.
- [ ] Set up **OpenAI API** service module to draft travel summaries and route descriptions.
- [ ] Create route-specific rate-limiting rules.

## Phase 4: Route Optimization Engine
- [ ] Implement Traveling Salesperson (TSP) heuristic algorithm in Python backend to order attractions by geographical proximity.
- [ ] Build interactive map UI on React frontend.
- [ ] Expose shareable URL links for custom itineraries.

## Phase 5: Production Deployment & Hardening
- [ ] Write Dockerfiles for container configurations.
- [ ] Set up **Redis Caching** layer for weather and destination attraction queries.
- [ ] Deploy frontend onto Vercel and backend onto Railway/Render.
