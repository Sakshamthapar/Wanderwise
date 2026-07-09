# WanderWise Database Schema Planning

Entity relationship structure mapped for PostgreSQL DB tables.

## 1. Users Table
Stores credentials and settings.
- `id` (PK, Integer, Auto-increment)
- `username` (Varchar, unique, index)
- `email` (Varchar, unique, index)
- `hashed_password` (Varchar)
- `is_active` (Boolean, default: true)
- `created_at` (Timestamp)
- `updated_at` (Timestamp)

## 2. Trips Table
Stores Saved Itineraries created by users.
- `id` (PK, UUID or Integer)
- `user_id` (FK, Users.id)
- `destination_name` (Varchar, index)
- `start_date` (Date, Nullable)
- `end_date` (Date, Nullable)
- `budget_tier` (Varchar, e.g. "budget", "moderate", "luxury")
- `is_public` (Boolean, default: false)
- `created_at` (Timestamp)

## 3. ItineraryDays Table
Days schedule structure under a Trip.
- `id` (PK, Integer)
- `trip_id` (FK, Trips.id, Cascade Delete)
- `day_number` (Integer, e.g. 1, 2, 3)
- `summary` (Text)

## 4. ItineraryActivities Table
Timeline events for a specific day.
- `id` (PK, Integer)
- `day_id` (FK, ItineraryDays.id, Cascade Delete)
- `title` (Varchar)
- `description` (Text)
- `time_of_day` (Varchar, e.g., "09:00", "Morning", "Afternoon")
- `latitude` (Float, Nullable)
- `longitude` (Float, Nullable)
- `order` (Integer)
