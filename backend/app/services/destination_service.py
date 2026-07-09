from sqlalchemy.orm import Session, joinedload
from app.models.destination import Destination, Attraction, FoodGuide, CultureRule, HiddenGem, Hotel
from typing import List, Optional


class DestinationService:
    @staticmethod
    def get_destination_by_title(db: Session, title: str) -> Optional[Destination]:
        """Queries database for destination matching title string."""
        return db.query(Destination).filter(Destination.title.ilike(f"%{title}%")).first()

    @staticmethod
    def search_suggestions(db: Session, query: str) -> List[str]:
        """Returns autocomplete suggestions names for travelers searches."""
        if not query:
            return []
        results = db.query(Destination.title).filter(
            Destination.title.ilike(f"%{query}%")
        ).limit(5).all()
        return [row[0] for row in results]

    @staticmethod
    def explore_destinations(
        db: Session,
        budget: Optional[str] = None,
        style: Optional[str] = None,
        category: Optional[str] = None,
        sort_by: Optional[str] = None
    ) -> List[Destination]:
        """Queries destinations with advanced filter matches and sorting rules."""
        query = db.query(Destination)
        
        # 1. Extensible tag filters matching budget tier rules
        if budget:
            # Map simplified query budget tiers (e.g. Budget -> $49, Standard -> $79, Luxury -> $100+)
            if budget.lower() == "budget":
                query = query.filter(Destination.budget_range.ilike("%$49%"))
            elif budget.lower() == "standard":
                query = query.filter(Destination.budget_range.ilike("%$79%"))
            elif budget.lower() == "luxury":
                # For luxury match anything else or higher ranges
                query = query.filter(~Destination.budget_range.ilike("%$49%"))
            else:
                query = query.filter(Destination.budget_range.ilike(f"%{budget}%"))
            
        # 2. Travel Type (Style) Filter - matches keyword in description or location
        if style and style.lower() != "all":
            query = query.filter(Destination.description.ilike(f"%{style}%"))

        # 3. Category Filter - maps categories to keywords
        if category and category.lower() != "all":
            keyword_map = {
                "beaches": ["beach", "sea", "ocean", "coastal", "island"],
                "mountains": ["mountain", "ridge", "peak", "volcano", "climb"],
                "cities": ["city", "metropolis", "town", "urban"],
                "adventure": ["adventure", "sports", "hike", "trek", "surf"],
                "historical": ["historic", "ancient", "temple", "monument", "ruins"],
                "nature": ["nature", "park", "forest", "waterfall", "valley", "green"],
                "wildlife": ["wildlife", "safari", "animal", "zoo"],
                "spiritual": ["spiritual", "temple", "sacred", "holy", "monastery"]
            }
            mapped_words = keyword_map.get(category.lower(), [category.lower()])
            # Build filters matching any keyword in the category mapping
            from sqlalchemy import or_
            filters = [Destination.description.ilike(f"%{word}%") for word in mapped_words]
            query = query.filter(or_(*filters))

        # 4. Sorting rules
        if sort_by == "AI Recommended" or sort_by == "AI Rating" or sort_by == "Popularity":
            query = query.order_by(Destination.rating.desc())
        elif sort_by == "Highest Rated":
            query = query.order_by(Destination.rating.desc())
        elif sort_by == "Lowest Budget" or sort_by == "Budget":
            query = query.order_by(Destination.budget_range.asc())
        elif sort_by == "Trending" or sort_by == "Most Visited":
            query = query.order_by(Destination.ai_score.desc())

        return query.all()

    @staticmethod
    def get_destination_details(db: Session, dest_id: int) -> Optional[Destination]:
        """Fetches complete profile details, avoiding N+1 queries by eager loading associations."""
        return db.query(Destination).options(
            joinedload(Destination.attractions),
            joinedload(Destination.hotels),
            joinedload(Destination.food_guides),
            joinedload(Destination.culture_rules),
            joinedload(Destination.hidden_gems)
        ).filter(Destination.id == dest_id).first()

    @staticmethod
    def seed_initial_data(db: Session) -> None:
        """Seeds standard test sights and backfills relations for developer preview flows."""
        # 1. Main Destination profiles
        if db.query(Destination).count() == 0:
            bali = Destination(
                title="Bali, Indonesia",
                country="Indonesia",
                location="Southeast Asia",
                rating=4.8,
                ai_score=95,
                budget_range="$49 / day",
                weather_temp="28°C Sunny",
                best_season="Apr - Oct",
                description="Tropical beaches, historic temples, and lush volcanic mountain ridges. Perfect for couples seeking adventure and spiritual relaxation.",
                image_url="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80"
            )
            db.add(bali)
            
            santorini = Destination(
                title="Santorini, Greece",
                country="Greece",
                location="Cyclades Islands",
                rating=4.9,
                ai_score=97,
                budget_range="$79 / day",
                weather_temp="24°C Breezy",
                best_season="May - Oct",
                description="Iconic whitewashed cliffside villages overlooking the azure Aegean Sea. Popular for luxury honeymoons, scenic views, and historic ruins.",
                image_url="https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80"
            )
            db.add(santorini)
            db.commit()

        # 2. Bali Relations Backfill
        bali_db = db.query(Destination).filter(Destination.title == "Bali, Indonesia").first()
        if bali_db:
            if db.query(Attraction).filter(Attraction.destination_id == bali_db.id).count() == 0:
                db.add_all([
                    Attraction(
                        destination_id=bali_db.id,
                        name="Tanah Lot Temple",
                        rating=4.7,
                        entry_fee="₹300",
                        timings="7:00 AM - 7:00 PM",
                        duration="2 Hours",
                        image_url="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=400&q=80"
                    ),
                    Attraction(
                        destination_id=bali_db.id,
                        name="Uluwatu Temple Cliff",
                        rating=4.8,
                        entry_fee="₹250",
                        timings="9:00 AM - 6:00 PM",
                        duration="3 Hours",
                        image_url="https://images.unsplash.com/photo-1537953773315-2213cdc2769c?auto=format&fit=crop&w=400&q=80"
                    )
                ])
            if db.query(FoodGuide).filter(FoodGuide.destination_id == bali_db.id).count() == 0:
                db.add_all([
                    FoodGuide(
                        destination_id=bali_db.id,
                        name="Nasi Goreng",
                        is_veg="Non-Veg Available",
                        must_try="Traditional fried rice served with fried egg and satay skewers.",
                        restaurants="Warung Sika, Made's Warung",
                        image_url="https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?auto=format&fit=crop&w=450&q=80"
                    )
                ])
            if db.query(CultureRule).filter(CultureRule.destination_id == bali_db.id).count() == 0:
                db.add(CultureRule(
                    destination_id=bali_db.id,
                    festivals="Nyepi Day (Day of Silence), Galungan",
                    traditions="Daily flower offerings (Canang Sari), Kecak Dance",
                    language="Indonesian, Balinese",
                    currency="Indonesian Rupiah (IDR)",
                    etiquette="Always dress modestly at temples, use right hand to hand over items.",
                    dress_code="Sarong and sash required at holy sites."
                ))
            if db.query(HiddenGem).filter(HiddenGem.destination_id == bali_db.id).count() == 0:
                db.add_all([
                    HiddenGem(
                        destination_id=bali_db.id,
                        title="Nyang Nyang Secret Beach",
                        description="Secluded white sand beach hidden beneath a cliff, quiet and peaceful.",
                        category="Secret Beach",
                        image_url="https://images.unsplash.com/photo-1537953773315-2213cdc2769c?auto=format&fit=crop&w=400&q=80"
                    )
                ])
            db.commit()

        # 3. Santorini Relations Backfill
        santorini_db = db.query(Destination).filter(Destination.title == "Santorini, Greece").first()
        if santorini_db:
            if db.query(Attraction).filter(Attraction.destination_id == santorini_db.id).count() == 0:
                db.add_all([
                    Attraction(
                        destination_id=santorini_db.id,
                        name="Oia Sunset Castle",
                        rating=4.9,
                        entry_fee="Free",
                        timings="24 Hours (Best at sunset)",
                        duration="2 Hours",
                        image_url="https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=400&q=80"
                    ),
                    Attraction(
                        destination_id=santorini_db.id,
                        name="Akrotiri Archaeological Site",
                        rating=4.6,
                        entry_fee="₹1,200",
                        timings="8:00 AM - 8:00 PM",
                        duration="3 Hours",
                        image_url="https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&w=400&q=80"
                    )
                ])
            if db.query(FoodGuide).filter(FoodGuide.destination_id == santorini_db.id).count() == 0:
                db.add_all([
                    FoodGuide(
                        destination_id=santorini_db.id,
                        name="Greek Souvlaki & Tzatziki",
                        is_veg="Non-Veg Available",
                        must_try="Skewered meat wrapped in pita bread with fresh garlic cucumber yoghurt.",
                        restaurants="PitoGyros, Lucky's Souvlaki",
                        image_url="https://images.unsplash.com/photo-1532636875304-0c8fe119aba9?auto=format&fit=crop&w=450&q=80"
                    )
                ])
            if db.query(CultureRule).filter(CultureRule.destination_id == santorini_db.id).count() == 0:
                db.add(CultureRule(
                    destination_id=santorini_db.id,
                    festivals="Ifestia Festival (Volcano reconstruction fireworks)",
                    traditions="Orthodox Easter celebrations, local wine making",
                    language="Greek, English",
                    currency="Euro (EUR)",
                    etiquette="Always cover shoulders and knees when visiting monasteries. Refrain from taking photos of people without permission.",
                    dress_code="Smart-casual in fine dining; modest cover-ups in religious houses."
                ))
            if db.query(HiddenGem).filter(HiddenGem.destination_id == santorini_db.id).count() == 0:
                db.add_all([
                    HiddenGem(
                        destination_id=santorini_db.id,
                        title="Eros Secret Black Sand Beach",
                        description="Quiet, dramatically framed black volcanic sand beach offering ultimate seclusion away from tourist centers.",
                        category="Unknown Beach",
                        image_url="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80"
                    )
                ])
            db.commit()

        # 4. Indian Destinations Seeding
        from app.services.seed_data import SEED_DESTINATIONS
        
        for dest_data in SEED_DESTINATIONS:
            dest_db = db.query(Destination).filter(Destination.title == dest_data["title"]).first()
            if not dest_db:
                dest_db = Destination(
                    title=dest_data["title"],
                    country=dest_data["country"],
                    location=dest_data["location"],
                    rating=dest_data["rating"],
                    ai_score=dest_data["ai_score"],
                    budget_range=dest_data["budget_range"],
                    weather_temp=dest_data["weather_temp"],
                    best_season=dest_data["best_season"],
                    description=dest_data["description"],
                    image_url=dest_data["image_url"]
                )
                db.add(dest_db)
                db.commit()
                db.refresh(dest_db)
                
            # Seed Hotels
            if db.query(Hotel).filter(Hotel.destination_id == dest_db.id).count() == 0:
                for h in dest_data["hotels"]:
                    db.add(Hotel(
                        destination_id=dest_db.id,
                        name=h["name"],
                        category=h["category"],
                        rating=h["rating"],
                        price_per_night=h["price_per_night"],
                        address=h["address"],
                        description=h["description"],
                        image_url=h["image_url"],
                        amenities=h["amenities"]
                    ))
            
            # Seed Attractions
            if db.query(Attraction).filter(Attraction.destination_id == dest_db.id).count() == 0:
                for a in dest_data["attractions"]:
                    db.add(Attraction(
                        destination_id=dest_db.id,
                        name=a["name"],
                        rating=a["rating"],
                        entry_fee=a["entry_fee"],
                        timings=a["timings"],
                        duration=a["duration"],
                        image_url=a["image_url"],
                        description=a["description"],
                        category=a["category"],
                        latitude=a["latitude"],
                        longitude=a["longitude"],
                        popularity_score=a["popularity_score"]
                    ))
            
            # Seed Food Guide
            if db.query(FoodGuide).filter(FoodGuide.destination_id == dest_db.id).count() == 0:
                fg = dest_data["food_guide"]
                db.add(FoodGuide(
                    destination_id=dest_db.id,
                    name=fg["name"],
                    is_veg=fg["is_veg"],
                    must_try=fg["must_try"],
                    restaurants=fg["restaurants"],
                    image_url=fg["image_url"]
                ))
                
            # Seed Culture Rule
            if db.query(CultureRule).filter(CultureRule.destination_id == dest_db.id).count() == 0:
                cr = dest_data["culture_rule"]
                db.add(CultureRule(
                    destination_id=dest_db.id,
                    festivals=cr["festivals"],
                    traditions=cr["traditions"],
                    language=cr["language"],
                    currency=cr["currency"],
                    etiquette=cr["etiquette"],
                    dress_code=cr["dress_code"]
                ))
                
            # Seed Hidden Gem
            if db.query(HiddenGem).filter(HiddenGem.destination_id == dest_db.id).count() == 0:
                hg = dest_data["hidden_gem"]
                db.add(HiddenGem(
                    destination_id=dest_db.id,
                    title=hg["title"],
                    description=hg["description"],
                    category=hg["category"],
                    image_url=hg["image_url"]
                ))
            db.commit()
