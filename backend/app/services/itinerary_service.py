from sqlalchemy.orm import Session
from app.models.destination import Destination, Attraction, HiddenGem, FoodGuide, Hotel
from app.models.trip import Trip, ItineraryItem
from typing import List, Optional
import random

class ItineraryService:
    @staticmethod
    def recommend_hotel(db: Session, destination_id: int, budget: float, duration: int) -> Optional[Hotel]:
        """Selects a suitable hotel based on the traveler's daily budget allocation."""
        hotels = db.query(Hotel).filter(Hotel.destination_id == destination_id).all()
        if not hotels:
            return None
            
        daily_budget = budget / max(duration, 1)
        
        # Categorize by price per night (assuming standard INR pricing in DB)
        # Low: < ₹3000, Mid: ₹3000 - ₹8000, High: > ₹8000
        # If daily budget is low, try to find Budget hotels, etc.
        category_pref = "Budget"
        if daily_budget >= 15000: # High threshold
            category_pref = "Luxury"
        elif daily_budget >= 5000:
            category_pref = "Mid-range"
            
        matching_hotels = [h for h in hotels if h.category.lower() == category_pref.lower()]
        if not matching_hotels:
            # Fallback to any hotel sorted by price
            hotels_sorted = sorted(hotels, key=lambda x: x.price_per_night)
            if category_pref == "Luxury":
                return hotels_sorted[-1]
            elif category_pref == "Mid-range":
                return hotels_sorted[len(hotels_sorted) // 2]
            else:
                return hotels_sorted[0]
                
        return random.choice(matching_hotels)

    @staticmethod
    def generate_itinerary(db: Session, trip: Trip) -> List[ItineraryItem]:
        """Generates dynamic daily activities based on attractions, food, and hidden gems."""
        destination_id = trip.destination_id
        if not destination_id:
            # Try to lookup destination by title
            from app.services.destination_service import DestinationService
            dest = DestinationService.get_destination_by_title(db, trip.destination_name)
            if dest:
                destination_id = dest.id
                trip.destination_id = dest.id
            else:
                return []

        # Fetch destination contents
        attractions = db.query(Attraction).filter(Attraction.destination_id == destination_id).all()
        hidden_gems = db.query(HiddenGem).filter(HiddenGem.destination_id == destination_id).all()
        food_guides = db.query(FoodGuide).filter(FoodGuide.destination_id == destination_id).all()

        if not attractions:
            return []

        # Categorize attractions
        history_attrs = []
        nature_attrs = []
        shopping_attrs = []
        other_attrs = []

        for attr in attractions:
            cat = (attr.category or "").lower()
            desc = (attr.description or "").lower()
            name = attr.name.lower()
            
            if any(w in cat or w in desc or w in name for w in ["history", "temple", "palace", "fort", "museum", "monastery", "church", "monument"]):
                history_attrs.append(attr)
            elif any(w in cat or w in desc or w in name for w in ["nature", "lake", "view", "sunset", "beach", "waterfall", "park", "garden", "mountain", "hill", "valley"]):
                nature_attrs.append(attr)
            elif any(w in cat or w in desc or w in name for w in ["shopping", "market", "bazaar", "mall", "street", "craft"]):
                shopping_attrs.append(attr)
            else:
                other_attrs.append(attr)

        # Prioritize based on user interest tags
        pref = trip.preferences
        priority_pool = []
        normal_pool = []

        for attr in attractions:
            is_priority = False
            if pref:
                cat = (attr.category or "").lower()
                desc = (attr.description or "").lower()
                name = attr.name.lower()
                
                if pref.history and any(w in cat or w in desc or w in name for w in ["history", "temple", "palace", "fort", "museum"]):
                    is_priority = True
                if pref.nature and any(w in cat or w in desc or w in name for w in ["nature", "lake", "view", "beach", "waterfall", "park", "mountain"]):
                    is_priority = True
                if pref.shopping and any(w in cat or w in desc or w in name for w in ["shopping", "market", "bazaar"]):
                    is_priority = True
                if pref.adventure and any(w in cat or w in desc or w in name for w in ["adventure", "trek", "hike", "wildlife", "safari"]):
                    is_priority = True
            
            if is_priority:
                priority_pool.append(attr)
            else:
                normal_pool.append(attr)

        # Sort pools by rating/popularity
        priority_pool = sorted(priority_pool, key=lambda x: (x.popularity_score or 0.0, x.rating or 4.5), reverse=True)
        normal_pool = sorted(normal_pool, key=lambda x: (x.popularity_score or 0.0, x.rating or 4.5), reverse=True)
        
        # Unified list of attractions for scheduling (no duplicates)
        scheduled_attractions = priority_pool + normal_pool
        attr_index = 0

        # Retrieve a restaurant helper
        def get_restaurant_desc(slot_type: str) -> str:
            if not food_guides:
                return f"Enjoy local {slot_type} cuisine at a traditional restaurant"
            fg = random.choice(food_guides)
            return f"Taste local must-try: {fg.must_try}. Recommended: {fg.restaurants} ({fg.is_veg})"

        # Retrieve a hidden gem helper
        def get_hidden_gem_desc() -> tuple:
            if not hidden_gems:
                return ("Explore local secret pathways", "Local Explorer Trail")
            gem = random.choice(hidden_gems)
            return (f"Discover hidden gem: {gem.title}. {gem.description}", gem.title)

        itinerary_items = []
        duration = trip.duration

        for day in range(1, duration + 1):
            if duration == 1:
                # 1-Day Trip
                # Morning: Primary Attraction
                p_attr = scheduled_attractions[attr_index % len(scheduled_attractions)]
                attr_index += 1
                itinerary_items.append(ItineraryItem(
                    day_number=day,
                    time_slot="Morning",
                    activity=f"Visit {p_attr.name}",
                    location=p_attr.name,
                    duration=p_attr.duration,
                    notes=p_attr.description or f"Explore the beautiful views and culture at {p_attr.name}."
                ))

                # Afternoon: Lunch Recommendation & Afternoon Attraction
                itinerary_items.append(ItineraryItem(
                    day_number=day,
                    time_slot="Afternoon",
                    activity="Lunch Recommendation",
                    location="Local Eatery",
                    duration="1.5 Hours",
                    notes=get_restaurant_desc("lunch")
                ))
                
                a_attr = scheduled_attractions[attr_index % len(scheduled_attractions)]
                attr_index += 1
                itinerary_items.append(ItineraryItem(
                    day_number=day,
                    time_slot="Afternoon",
                    activity=f"Explore {a_attr.name}",
                    location=a_attr.name,
                    duration=a_attr.duration,
                    notes=a_attr.description or f"Spend a wonderful afternoon exploring {a_attr.name}."
                ))

                # Evening: Evening Market
                shop_item = shopping_attrs[0] if shopping_attrs else None
                shop_name = shop_item.name if shop_item else "Local Bazaar"
                shop_notes = shop_item.description if shop_item else "Stroll through traditional markets, buy local souvenirs, handicrafts and taste street food."
                itinerary_items.append(ItineraryItem(
                    day_number=day,
                    time_slot="Evening",
                    activity=f"Shop at {shop_name}",
                    location=shop_name,
                    duration="2 Hours",
                    notes=shop_notes
                ))

                # Night: Dinner Suggestion
                itinerary_items.append(ItineraryItem(
                    day_number=day,
                    time_slot="Night",
                    activity="Dinner & Relax",
                    location="Fine Dining",
                    duration="2 Hours",
                    notes=get_restaurant_desc("dinner")
                ))

            elif duration == 2:
                # 2-Day Trip
                if day == 1:
                    # Day 1: Major Attractions, Food, Shopping
                    p1 = scheduled_attractions[attr_index % len(scheduled_attractions)]
                    attr_index += 1
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Morning",
                        activity=f"Visit {p1.name}",
                        location=p1.name,
                        duration=p1.duration,
                        notes=p1.description or "Stunning views."
                    ))
                    
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Afternoon",
                        activity="Lunch Break",
                        location="Local Cafe",
                        duration="1.5 Hours",
                        notes=get_restaurant_desc("lunch")
                    ))
                    
                    p2 = scheduled_attractions[attr_index % len(scheduled_attractions)]
                    attr_index += 1
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Afternoon",
                        activity=f"Sightseeing at {p2.name}",
                        location=p2.name,
                        duration=p2.duration,
                        notes=p2.description or "Beautiful architectural masterpiece."
                    ))

                    shop_item = shopping_attrs[0] if shopping_attrs else None
                    shop_name = shop_item.name if shop_item else "City Shopping Hub"
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Evening",
                        activity=f"Shopping at {shop_name}",
                        location=shop_name,
                        duration="2 Hours",
                        notes="Collect traditional items and souvenir crafts."
                    ))
                    
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Night",
                        activity="Dinner",
                        location="Sit-down Restaurant",
                        duration="2 Hours",
                        notes=get_restaurant_desc("dinner")
                    ))
                else:
                    # Day 2: Remaining Attractions, Hidden Gems, Sunset Point
                    p3 = scheduled_attractions[attr_index % len(scheduled_attractions)]
                    attr_index += 1
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Morning",
                        activity=f"Explore {p3.name}",
                        location=p3.name,
                        duration=p3.duration,
                        notes=p3.description or "A serene attraction."
                    ))
                    
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Afternoon",
                        activity="Local Lunch",
                        location="Authentic Restaurant",
                        duration="1.5 Hours",
                        notes=get_restaurant_desc("lunch")
                    ))

                    gem_desc, gem_loc = get_hidden_gem_desc()
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Afternoon",
                        activity="Discover Secret Spot",
                        location=gem_loc,
                        duration="2 Hours",
                        notes=gem_desc
                    ))

                    # Sunset Point (attraction with sunset in name/desc, or fallback)
                    sunset_attr = None
                    for a in attractions:
                        if "sunset" in a.name.lower() or "sunset" in (a.description or "").lower() or "view" in a.name.lower():
                            sunset_attr = a
                            break
                    sunset_loc = sunset_attr.name if sunset_attr else "Scenic Sunset Viewpoint"
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Evening",
                        activity="Sunset View & Photography",
                        location=sunset_loc,
                        duration="1.5 Hours",
                        notes="Capture scenic views as the sun goes down."
                    ))

                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Night",
                        activity="Farewell Dinner",
                        location="Seaside/Cliffside Dining",
                        duration="2 Hours",
                        notes=get_restaurant_desc("dinner")
                    ))

            elif duration == 3:
                # 3-Day Trip: Spread attractions. Balance: History, Nature, Food, Shopping, Relaxation
                if day == 1:
                    # History & Culture focus
                    hist_items = [a for a in scheduled_attractions if a in history_attrs]
                    p1 = hist_items[0] if hist_items else scheduled_attractions[attr_index % len(scheduled_attractions)]
                    if hist_items: history_attrs.remove(p1)
                    else: attr_index += 1
                    
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Morning",
                        activity=f"Historical Walk at {p1.name}",
                        location=p1.name,
                        duration=p1.duration,
                        notes=p1.description
                    ))
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Afternoon",
                        activity="Traditional Lunch",
                        location="Heritage Warung",
                        duration="1.5 Hours",
                        notes=get_restaurant_desc("lunch")
                    ))
                    
                    p2 = scheduled_attractions[attr_index % len(scheduled_attractions)]
                    attr_index += 1
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Afternoon",
                        activity=f"Explore Heritage Site: {p2.name}",
                        location=p2.name,
                        duration=p2.duration,
                        notes=p2.description
                    ))
                    
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Evening",
                        activity="Local Heritage Craft Shopping",
                        location="Local Crafts Bazaar",
                        duration="2 Hours",
                        notes="Browse through handmade artifacts and unique souvenirs."
                    ))
                    
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Night",
                        activity="Dinner",
                        location="Heritage Restaurant",
                        duration="2 Hours",
                        notes=get_restaurant_desc("dinner")
                    ))
                elif day == 2:
                    # Nature & Landscape focus
                    nat_items = [a for a in scheduled_attractions if a in nature_attrs]
                    p1 = nat_items[0] if nat_items else scheduled_attractions[attr_index % len(scheduled_attractions)]
                    if nat_items: nature_attrs.remove(p1)
                    else: attr_index += 1

                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Morning",
                        activity=f"Nature Exploration: {p1.name}",
                        location=p1.name,
                        duration=p1.duration,
                        notes=p1.description
                    ))
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Afternoon",
                        activity="Lunch in the Greenery",
                        location="Eco Cafe",
                        duration="1.5 Hours",
                        notes=get_restaurant_desc("lunch")
                    ))
                    
                    p2 = scheduled_attractions[attr_index % len(scheduled_attractions)]
                    attr_index += 1
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Afternoon",
                        activity=f"Scenic Trek at {p2.name}",
                        location=p2.name,
                        duration=p2.duration,
                        notes=p2.description
                    ))
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Evening",
                        activity="Relaxing Sunset View",
                        location="Mountain Cliff / Beachside",
                        duration="2 Hours",
                        notes="Sit back, unwind, and view the sunset."
                    ))
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Night",
                        activity="Campfire Dinner",
                        location="Resort Lounge",
                        duration="2 Hours",
                        notes=get_restaurant_desc("dinner")
                    ))
                else:
                    # Hidden Gems & Shopping & Relaxation
                    gem_desc, gem_loc = get_hidden_gem_desc()
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Morning",
                        activity="Find Secret Sanctuary",
                        location=gem_loc,
                        duration="3 Hours",
                        notes=gem_desc
                    ))
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Afternoon",
                        activity="Leisurely Cafe Lunch",
                        location="Cozy Bistro",
                        duration="2 Hours",
                        notes=get_restaurant_desc("lunch")
                    ))
                    
                    p3 = scheduled_attractions[attr_index % len(scheduled_attractions)]
                    attr_index += 1
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Afternoon",
                        activity=f"Visit {p3.name}",
                        location=p3.name,
                        duration=p3.duration,
                        notes=p3.description
                    ))
                    
                    shop_item = shopping_attrs[-1] if len(shopping_attrs) > 1 else (shopping_attrs[0] if shopping_attrs else None)
                    shop_name = shop_item.name if shop_item else "Main Street Mall"
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Evening",
                        activity=f"Bazaar Shopping at {shop_name}",
                        location=shop_name,
                        duration="2 Hours",
                        notes="Final shopping spree for local fabrics and jewelry."
                    ))
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Night",
                        activity="Grand Farewell Dinner",
                        location="Fine Restaurant",
                        duration="2 Hours",
                        notes=get_restaurant_desc("dinner")
                    ))

            elif duration == 4:
                # 4-Day Trip: Include Half-day leisure, local experiences, street food, photography points
                if day <= 3:
                    # Day 1-3: Balanced sightseeing
                    p1 = scheduled_attractions[attr_index % len(scheduled_attractions)]
                    attr_index += 1
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Morning",
                        activity=f"Explore {p1.name}",
                        location=p1.name,
                        duration=p1.duration,
                        notes=p1.description
                    ))
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Afternoon",
                        activity="Lunch Recommendation",
                        location="Traditional Diner",
                        duration="1.5 Hours",
                        notes=get_restaurant_desc("lunch")
                    ))
                    p2 = scheduled_attractions[attr_index % len(scheduled_attractions)]
                    attr_index += 1
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Afternoon",
                        activity=f"Sightseeing at {p2.name}",
                        location=p2.name,
                        duration=p2.duration,
                        notes=p2.description
                    ))
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Evening",
                        activity="Evening Stroll",
                        location="Market Square",
                        duration="2 Hours",
                        notes="Interact with locals and photograph street views."
                    ))
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Night",
                        activity="Dinner",
                        location="Local Bistro",
                        duration="2 Hours",
                        notes=get_restaurant_desc("dinner")
                    ))
                else:
                    # Day 4: Leisure and street food
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Morning",
                        activity="Half-day Leisure & Rest",
                        location="Hotel Lounge / Cafe",
                        duration="4 Hours",
                        notes="Spend a quiet morning relaxing, waking up late, or swimming in the hotel pool."
                    ))
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Afternoon",
                        activity="Street Food Crawl",
                        location="Food Street",
                        duration="2.5 Hours",
                        notes="Hop between local stalls and try delicacies: " + get_restaurant_desc("lunch")
                    ))
                    
                    gem_desc, gem_loc = get_hidden_gem_desc()
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Afternoon",
                        activity="Visit Photo Point",
                        location=gem_loc,
                        duration="2 Hours",
                        notes=f"Capture beautiful instagram-worthy photos. {gem_desc}"
                    ))
                    
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Evening",
                        activity="Sunset Photography",
                        location="Viewpoint Peak",
                        duration="1.5 Hours",
                        notes="Bring your camera for golden hour photography."
                    ))
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Night",
                        activity="Farewell Feast",
                        location="Signature Diner",
                        duration="2 Hours",
                        notes=get_restaurant_desc("dinner")
                    ))

            else:
                # 5+ Day Trip: Distribute all attractions
                if day % 2 == 0:
                    # Sightseeing day
                    p1 = scheduled_attractions[attr_index % len(scheduled_attractions)]
                    attr_index += 1
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Morning",
                        activity=f"Tour {p1.name}",
                        location=p1.name,
                        duration=p1.duration,
                        notes=p1.description
                    ))
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Afternoon",
                        activity="Lunch Stop",
                        location="Scenic Cafe",
                        duration="1.5 Hours",
                        notes=get_restaurant_desc("lunch")
                    ))
                    
                    p2 = scheduled_attractions[attr_index % len(scheduled_attractions)]
                    attr_index += 1
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Afternoon",
                        activity=f"Visit {p2.name}",
                        location=p2.name,
                        duration=p2.duration,
                        notes=p2.description
                    ))
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Evening",
                        activity="Bazaar Stroll",
                        location="Central Market",
                        duration="2 Hours",
                        notes="Browse through native products."
                    ))
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Night",
                        activity="Dinner & Music",
                        location="Live Lounge",
                        duration="2 Hours",
                        notes=get_restaurant_desc("dinner")
                    ))
                elif day == 3:
                    # Rest & Wellness Day
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Morning",
                        activity="Late Morning & Rest Period",
                        location="Hotel Resort",
                        duration="4 Hours",
                        notes="Take a break from sightseeing, get a massage, read a book, or enjoy breakfast in bed."
                    ))
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Afternoon",
                        activity="Cafe Hopping & Art Walks",
                        location="Art District",
                        duration="3 Hours",
                        notes="Explore local art galleries, souvenir shops, and try special herbal tea."
                    ))
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Evening",
                        activity="Sunset Beach Walk",
                        location="Seaside Shore / Valley View",
                        duration="2 Hours",
                        notes="Watch the sunset calmly without any rush."
                    ))
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Night",
                        activity="Light Dinner",
                        location="Organic Warung",
                        duration="1.5 Hours",
                        notes=get_restaurant_desc("dinner")
                    ))
                elif day == 5:
                    # Nearby Excursion & Adventure
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Morning",
                        activity="Nearby Excursion Trail",
                        location="Outskirts Wilderness",
                        duration="5 Hours",
                        notes="A day trip excursion to nearby scenic nature parks, valleys, or adjacent islands."
                    ))
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Afternoon",
                        activity="Picnic Lunch",
                        location="Nature Spot",
                        duration="1.5 Hours",
                        notes="Eat a packaged local lunch amidst beautiful forest scenery."
                    ))
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Evening",
                        activity="Adventure Sports",
                        location="Adventure Camp",
                        duration="3 Hours",
                        notes="Engage in paragliding, river rafting, surfing or ATV rides depending on destination."
                    ))
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Night",
                        activity="Barbecue Feast",
                        location="Campfire Area",
                        duration="2 Hours",
                        notes="Celebrate the adventurous day with local barbecue skewers."
                    ))
                else:
                    # Hidden gems & local experiences
                    gem_desc, gem_loc = get_hidden_gem_desc()
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Morning",
                        activity="Hidden Gem Discovery",
                        location=gem_loc,
                        duration="3 Hours",
                        notes=gem_desc
                    ))
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Afternoon",
                        activity="Culinary Lesson",
                        location="Cooking Studio",
                        duration="2 Hours",
                        notes="Join a short class to learn how to cook native recipes."
                    ))
                    
                    p3 = scheduled_attractions[attr_index % len(scheduled_attractions)]
                    attr_index += 1
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Afternoon",
                        activity=f"Visit {p3.name}",
                        location=p3.name,
                        duration=p3.duration,
                        notes=p3.description
                    ))
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Evening",
                        activity="Souvenir Hunt",
                        location="Local Emporium",
                        duration="2 Hours",
                        notes="Buy final gifts, shawls, spices, tea packets."
                    ))
                    itinerary_items.append(ItineraryItem(
                        day_number=day,
                        time_slot="Night",
                        activity="Grand Dinner",
                        location="Top Rated Restaurant",
                        duration="2.5 Hours",
                        notes=get_restaurant_desc("dinner")
                    ))
                    
        return itinerary_items
