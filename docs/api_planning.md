# WanderWise API Route Planning

API Endpoints mapped for the WanderWise backend application.

## 1. Authentication (`/api/auth`)
- **POST `/register`**: Signs up a new traveler.
- **POST `/login`**: Validates credentials and returns JWT bearer token.
- **GET `/me`**: Retrieves authenticated user profile.

## 2. Destinations (`/api/destinations`)
- **GET `/search?q={query}`**: Triggers lookup for a specific location.
- **GET `/{id}/attractions`**: Returns list of top attractions.
- **GET `/{id}/food`**: Retrieves native food guides.
- **GET `/{id}/culture`**: Retrieves local social etiquettes and guidelines.

## 3. Weather Service (`/api/weather`)
- **GET `/current?lat={lat}&lon={lon}`**: Returns current weather conditions.
- **GET `/forecast?lat={lat}&lon={lon}`**: Returns 5-day weather trends.

## 4. Trip Planning (`/api/trips`)
- **POST `/generate`**: Generates a custom itinerary using OpenAI/Gemini based on duration, budget, and destination settings.
- **POST `/save`**: Persists travel plan to database.
- **GET `/saved`**: Retrieves saved itineraries for the logged-in user.
- **GET `/share/{share_token}`**: Retrieves shareable trip profiles (publicly accessible).
