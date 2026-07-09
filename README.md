# WanderWise — AI-Powered Travel Companion

WanderWise is a unified, enterprise-grade AI-powered travel planning companion that allows users to discover, compile, and manage their dream vacations. It brings together destination discovery, budget trackers, date schedules, and group planning interfaces into a premium user experience matching the visual aesthetics of Apple and Airbnb.

---

## 🚀 Key Core Features

- **Dynamic Overview Dashboard (Command Center)**: Syncs and displays real-time aggregated metrics (Trips Planned, Countries Planned, Saved Places, Travel Days, and Budget saved) directly from active database records. Includes a dynamic countdown banner with local weather updates for the user's next upcoming trip.
- **7-Step Trip Creation Wizard**: An intuitive, structured flow designed with progress states:
  - Step 1: Destination Selector (with smart autocompletes, recent searches, and popular suggestions).
  - Step 2: Date Picker (calculates duration, supports flexible toggles).
  - Step 3: Group Planner (adult/child headcount selectors and interactive traveler names list editor).
  - Step 4: Budget Planner (preset category tiers, ranges, manual overrides, and currency selectors).
  - Step 5: Interests & Vibe Tag Selector (adventure, beaches, history, road trips, etc.).
  - Step 6: Full Read-only Review Summary.
  - Step 7: DB-driven Save success screen.
- **Trip Portal ("My Trips")**: Categorizes trips by status tabs (Upcoming, Drafts, Completed, Cancelled, Archived). Supports interactive operations: edit settings overlay, duplicate plan, delete confirmations, and details modals.
- **Wishlist & Saved Places**: A dedicated catalog space supporting pagination, search queries, and multi-criteria sorting (Recently Saved, Highest Rated, Country Name, Lower Budget). Features optimistic UI heart toggles and interactive transitions.
- **Authentication**: JWT Bearer token authentication, protected frontend client routes, and strict database ownership checking on every resource.

---

## 🛠️ Technology Stack

### Frontend Client
- **Core**: React 18, TypeScript, React Router V6
- **Build Tool**: Vite (with lazy-load route code-splitting)
- **Styling**: Tailwind CSS & Glassmorphism design system
- **State & Sync**: TanStack Query (React Query) & Axios HTTP client
- **Animations**: Framer Motion

### Backend API
- **Framework**: FastAPI (Python)
- **Database ORM**: SQLAlchemy (PostgreSQL driver support)
- **Migrations**: Alembic
- **Schemas & Validation**: Pydantic V2
- **Security**: JWT Bearer Tokens, Passlib (Bcrypt password hashing), CORS Policies, global Rate Limiter Middleware

---

## 📂 Project Architecture

```
WanderWise/
├── frontend/                 # React SPA Client
│   ├── src/
│   │   ├── assets/           # Organized assets (logo, fallback images)
│   │   ├── components/       # Reusable layout widgets (Navbar, ProfileDropdown)
│   │   ├── constants/        # Central API parameters
│   │   ├── context/          # JWT authentication session context providers
│   │   ├── hooks/            # Custom React hooks (useAuth)
│   │   ├── layouts/          # Main viewport grid wrapper layouts
│   │   ├── pages/            # Page view screens (Wishlist, Trip Planner, Dashboard)
│   │   ├── services/         # Axios API clients (plannerService, wishlistService)
│   │   └── index.css         # Custom utility sheets
│   ├── vite.config.ts
│   └── tsconfig.json
│
├── backend/                  # FastAPI REST Service
│   ├── app/
│   │   ├── api/              # Routers (auth.py, planner.py, wishlist.py)
│   │   ├── core/             # Token decoders, configuration settings, logging
│   │   ├── database/         # Session maker connections
│   │   ├── middleware/       # Custom Rate Limiters
│   │   ├── models/           # SQLAlchemy ORMs (trip.py, wishlist.py, user.py)
│   │   └── schemas/          # Pydantic validation structures
│   ├── alembic/              # Migration configurations
│   ├── alembic.ini
│   └── requirements.txt
│
└── render.yaml               # Infrastructure-as-Code deploy scripts
```

---

## ⚙️ Environment Configurations

### Backend Settings (`backend/.env`)
Create a `.env` file inside the `backend` folder matching these keys:
```env
# Application Settings
PROJECT_NAME="WanderWise"
SECRET_KEY="your-production-safe-jwt-secret-key"
ACCESS_TOKEN_EXPIRE_MINUTES=60
ENVIRONMENT="production"

# Database Connection
DATABASE_URL="postgresql://user:password@localhost:5432/wanderwise"

# CORS Configurations (comma-separated origins)
BACKEND_CORS_ORIGINS='["http://localhost:3000", "https://wanderwise.onrender.com"]'
```

### Frontend Settings (`frontend/.env`)
Create a `.env` file inside the `frontend` folder:
```env
# Base URL targeting the FastAPI endpoint router
VITE_API_BASE_URL="http://localhost:8000"
```

---

## 🚀 Local Development Run Instructions

### Step 1: Backend API Service Setup
1. Open a terminal and move to `backend/`:
   ```bash
   cd backend
   ```
2. Setup and activate virtual environment:
   ```bash
   python -m venv .venv
   # Windows:
   .venv\Scripts\activate
   # macOS/Linux:
   source .venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run migrations and launch:
   ```bash
   # Run table creations / migrations
   uvicorn app.main:app --reload
   ```
   *FastAPI Docs interface: http://localhost:8000/docs*

### Step 2: Frontend Client Setup
1. Open a second terminal and move to `frontend/`:
   ```bash
   cd frontend
   ```
2. Install Node packages:
   ```bash
   npm install
   ```
3. Launch development server:
   ```bash
   npm run dev
   ```
   *Client dashboard interface: http://localhost:3000*

---

## 🌐 Production Deployment Instructions

### Deploying to Render.com
We utilize the centralized Blueprint infrastructure file [render.yaml](file:///c:/Users/Lenovo/Desktop/WanderWise/render.yaml) at the root to deploy the entire stack:
1. Connect your repository to Render.com.
2. Go to **Blueprints** and select **New Blueprint Instance**.
3. Render will automatically parse the `render.yaml` configurations to instantiate:
   - A secure managed PostgreSQL database instance.
   - A FastAPI Python backend instance (building from the `backend` folder).
   - A React Static Frontend hosting site (building from the `frontend` folder and publishing the `/dist` bundle).
4. Build environment variables will automatically link the database string to the backend, and inject the backend URL into the React build variables.

### Replacing Startup Creation with Alembic Migrations
For production staging safety:
1. Comment out `Base.metadata.create_all(bind=engine)` inside [main.py](file:///c:/Users/Lenovo/Desktop/WanderWise/backend/app/main.py) to prevent automatic table mutations on startup.
2. Initialize and runmigrations manually using command pipelines:
   ```bash
   alembic revision --autogenerate -m "Add core tables"
   alembic upgrade head
   ```

---

## 🗺️ Version 2.0 Roadmap

- **Split Expense Trackers**: Log daily spending and split tabs with group members.
- **Interactive Google Maps Pins**: Synchronize travel destinations and wishlists on live maps.
- **Weather Warnings Sync**: Pull climate indicators and storms alert overlays for planned itineraries.
