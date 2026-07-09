# Seed Data containing destinations, hotels, attractions, food guides, culture rules, and hidden gems for India content expansion.

SEED_DESTINATIONS = [
    {
        "title": "Jaipur, Rajasthan",
        "country": "India",
        "location": "Rajasthan",
        "rating": 4.8,
        "ai_score": 96,
        "budget_range": "₹3,500 / day",
        "weather_temp": "30°C Sunny",
        "best_season": "Nov - Feb",
        "description": "The capital of Rajasthan, known as the Pink City, famous for grand palaces, astronomical observatories, and traditional bazaars.",
        "image_url": "https://images.unsplash.com/photo-1477584322813-ac05e3f492b9?auto=format&fit=crop&w=800&q=80",
        "hotels": [
            {"name": "The Taj Rambagh Palace", "category": "Luxury", "rating": 4.9, "price_per_night": 35000.0, "address": "Bhawani Singh Rd, Jaipur", "description": "A legendary luxury palace hotel showcasing royal heritage.", "image_url": "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", "amenities": "Pool, Spa, Heritage Gardens, Butler Service, Fine Dining"},
            {"name": "ITC Rajputana", "category": "Luxury", "rating": 4.7, "price_per_night": 12000.0, "address": "Palace Road, Jaipur", "description": "Design inspired by traditional Rajasthani architecture.", "image_url": "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=400&q=80", "amenities": "Pool, Spa, Fitness Center, Royal Dining"},
            {"name": "Shahpura House", "category": "Mid-range", "rating": 4.5, "price_per_night": 6000.0, "address": "Devi Marg, Bani Park, Jaipur", "description": "A beautiful heritage hotel displaying classic Rajput styles.", "image_url": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=400&q=80", "amenities": "Free WiFi, Pool, Bar, Cultural Shows"},
            {"name": "Pearl Palace Heritage", "category": "Mid-range", "rating": 4.6, "price_per_night": 4500.0, "address": "Ajmer Road, Jaipur", "description": "Boutique heritage guesthouse with theme rooms.", "image_url": "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", "amenities": "Free WiFi, Roof-top Cafe, Room Service"},
            {"name": "Zostel Jaipur", "category": "Budget", "rating": 4.4, "price_per_night": 1200.0, "address": "Hawa Mahal Rd, Jaipur", "description": "Vibrant and cozy backpacker hostel in the heart of old city.", "image_url": "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=400&q=80", "amenities": "Free WiFi, Shared Kitchen, Common Lounges, City Walk Tours"}
        ],
        "attractions": [
            {"name": "Amer Fort", "rating": 4.8, "entry_fee": "₹500", "timings": "8:00 AM - 5:30 PM", "duration": "3 Hours", "image_url": "https://images.unsplash.com/photo-1590050752117-238cb061295a?auto=format&fit=crop&w=400&q=80", "description": "A majestic fort built on a hill with maze-like passages, temples, and mirrors.", "category": "Fort", "latitude": 26.9855, "longitude": 75.8513, "popularity_score": 9.8},
            {"name": "Hawa Mahal", "rating": 4.6, "entry_fee": "₹200", "timings": "9:00 AM - 5:00 PM", "duration": "1.5 Hours", "image_url": "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?auto=format&fit=crop&w=400&q=80", "description": "The Palace of Winds, a high screen wall built so royal women could observe street festivals.", "category": "Palace", "latitude": 26.9239, "longitude": 75.8267, "popularity_score": 9.5},
            {"name": "City Palace Jaipur", "rating": 4.7, "entry_fee": "₹700", "timings": "9:30 AM - 5:00 PM", "duration": "2.5 Hours", "image_url": "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=400&q=80", "description": "A grand palace complex containing Chandra Mahal, Mubarak Mahal palaces and museum displays.", "category": "Palace", "latitude": 26.9258, "longitude": 75.8236, "popularity_score": 9.2},
            {"name": "Jantar Mantar", "rating": 4.5, "entry_fee": "₹200", "timings": "9:00 AM - 4:30 PM", "duration": "2 Hours", "image_url": "https://images.unsplash.com/photo-1477584322813-ac05e3f492b9?auto=format&fit=crop&w=400&q=80", "description": "An astronomical observatory site with the world's largest stone sundial.", "category": "Observatory", "latitude": 26.9248, "longitude": 75.8245, "popularity_score": 8.9},
            {"name": "Johari Bazaar", "rating": 4.3, "entry_fee": "Free", "timings": "10:00 AM - 8:30 PM", "duration": "2 Hours", "image_url": "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=400&q=80", "description": "Traditional market famous for gems, jewelry, and tie-dye clothing.", "category": "Shopping Market", "latitude": 26.9212, "longitude": 75.8288, "popularity_score": 8.7}
        ],
        "food_guide": {
            "name": "Dal Baati Churma",
            "is_veg": "100% Veg",
            "must_try": "Traditional Rajasthani plate featuring baked wheat balls (Baati), spiced lentil curry (Dal), and sweet crushed wheat mixture (Churma).",
            "restaurants": "Laxmi Mishthan Bhandar (LMB), Chokhi Dhani",
            "image_url": "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=400&q=80"
        },
        "culture_rule": {
            "festivals": "Teej Festival, Elephant Festival, Jaipur Literature Festival",
            "traditions": "Ghoomar traditional dance, puppetry stories, hospitality greeting (Padharo Mhare Desh)",
            "language": "Hindi, Rajasthani, Marwari",
            "currency": "Indian Rupee (INR)",
            "etiquette": "Greet elders with folded hands (Namaste). Remove shoes before entering local houses and temples.",
            "dress_code": "Cover shoulders and knees. Colorful traditional attire is welcomed."
        },
        "hidden_gem": {
            "title": "Panna Meena ka Kund",
            "description": "An ancient, beautifully symmetrical stepwell and rainwater catchment pool.",
            "category": "Stepwell",
            "image_url": "https://images.unsplash.com/photo-1590050752117-238cb061295a?auto=format&fit=crop&w=400&q=80"
        }
    },
    {
        "title": "Udaipur, Rajasthan",
        "country": "India",
        "location": "Rajasthan",
        "rating": 4.9,
        "ai_score": 98,
        "budget_range": "₹4,000 / day",
        "weather_temp": "28°C Clear",
        "best_season": "Nov - Feb",
        "description": "The City of Lakes and Venice of the East, Udaipur is famed for its shimmering lakes, fairytale palaces, and scenic hills.",
        "image_url": "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80",
        "hotels": [
            {"name": "Taj Lake Palace", "category": "Luxury", "rating": 5.0, "price_per_night": 45000.0, "address": "Lake Pichola, Udaipur", "description": "An iconic white-marble palace hotel floating in the middle of Lake Pichola.", "image_url": "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", "amenities": "Pool, Spa, Floating Dining, Royal Boat Arrival, Butler Service"},
            {"name": "The Leela Palace Udaipur", "category": "Luxury", "rating": 4.9, "price_per_night": 32000.0, "address": "Lake Pichola, Udaipur", "description": "Ultra-luxury hotel overlooking Lake Pichola and Aravali Hills.", "image_url": "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=400&q=80", "amenities": "Pool, Spa, Lakeview Dining, Gym"},
            {"name": "Jagmandir Island Palace Hotel", "category": "Mid-range", "rating": 4.6, "price_per_night": 9000.0, "address": "Lake Pichola Island, Udaipur", "description": "Heritage resort located on Jagmandir island in Lake Pichola.", "image_url": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=400&q=80", "amenities": "Restaurant, Lake views, Gardens, Spa"},
            {"name": "Mewar Haveli", "category": "Mid-range", "rating": 4.4, "price_per_night": 4000.0, "address": "Lal Ghat, Udaipur", "description": "Traditional lakeside haveli overlooking Lake Pichola with rooftop dining.", "image_url": "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", "amenities": "Free WiFi, Rooftop Restaurants, Lake View"},
            {"name": "Bunkyard Hostel", "category": "Budget", "rating": 4.3, "price_per_night": 1000.0, "address": "Lal Ghat, Udaipur", "description": "Vibrant and artistic hostel offering beautiful lake views from rooftop.", "image_url": "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=400&q=80", "amenities": "Free WiFi, Rooftop Cafe, Musical Evenings, City tours"}
        ],
        "attractions": [
            {"name": "City Palace Udaipur", "rating": 4.9, "entry_fee": "₹400", "timings": "9:00 AM - 5:30 PM", "duration": "3 Hours", "image_url": "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=400&q=80", "description": "A magnificent palace complex showcasing Mewar architectural grandeur along Lake Pichola.", "category": "Palace", "latitude": 24.5764, "longitude": 73.6835, "popularity_score": 9.9},
            {"name": "Lake Pichola", "rating": 4.8, "entry_fee": "₹300 (Boating)", "timings": "9:00 AM - 6:00 PM", "duration": "1.5 Hours", "image_url": "https://images.unsplash.com/photo-1589136777351-fdc9c9c853be?auto=format&fit=crop&w=400&q=80", "description": "An artificial fresh water lake featuring floating palaces and beautiful boat rides.", "category": "Lake", "latitude": 24.5714, "longitude": 73.6791, "popularity_score": 9.7},
            {"name": "Jagdish Temple", "rating": 4.6, "entry_fee": "Free", "timings": "5:00 AM - 10:00 PM", "duration": "1 Hour", "image_url": "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=400&q=80", "description": "A large Hindu temple in the middle of Udaipur decorated with stone carvings.", "category": "Temple", "latitude": 24.5792, "longitude": 73.6848, "popularity_score": 9.0},
            {"name": "Sajjangarh Monsoon Palace", "rating": 4.5, "entry_fee": "₹150", "timings": "9:00 AM - 6:00 PM", "duration": "2 Hours", "image_url": "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?auto=format&fit=crop&w=400&q=80", "description": "A hilltop palatial residence offering panoramic views of lakes and surrounding hills.", "category": "Palace", "latitude": 24.5901, "longitude": 73.6391, "popularity_score": 8.8},
            {"name": "Saheliyon-ki-Bari", "rating": 4.4, "entry_fee": "₹100", "timings": "9:00 AM - 7:00 PM", "duration": "1.5 Hours", "image_url": "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=400&q=80", "description": "Courtyard garden built for royal ladies featuring fountains, marble elephants, and pools.", "category": "Garden", "latitude": 24.6009, "longitude": 73.6874, "popularity_score": 8.5}
        ],
        "food_guide": {
            "name": "Kadhi Kachori & Mewari Thali",
            "is_veg": "100% Veg",
            "must_try": "Spiced deep fried bread (Kachori) topped with thick yogurt curry (Kadhi), followed by an authentic Mewari thali feast.",
            "restaurants": "Natraj Dining Hall, Ambrai Restaurant",
            "image_url": "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=400&q=80"
        },
        "culture_rule": {
            "festivals": "Mewar Festival, Shilpgram Crafts Fair",
            "traditions": "Puppet theater arts (Kathputli), Dharohar traditional dance at Bagore ki Haveli",
            "language": "Hindi, Mewari, Rajasthani",
            "currency": "Indian Rupee (INR)",
            "etiquette": "Cover up appropriately when traversing old towns. Respect local royal customs.",
            "dress_code": "Smart casual; wrap shawl around shoulders when entering holy sites."
        },
        "hidden_gem": {
            "title": "Bahubali Hills, Badi Lake",
            "description": "A hidden hill viewpoint overlooking Lake Badi, offering dramatic valley canyon views.",
            "category": "Viewpoint Point",
            "image_url": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80"
        }
    },
    {
        "title": "Manali, Himachal Pradesh",
        "country": "India",
        "location": "Himachal Pradesh",
        "rating": 4.7,
        "ai_score": 95,
        "budget_range": "₹3,000 / day",
        "weather_temp": "15°C Cool",
        "best_season": "Oct - Jun",
        "description": "A high-altitude Himalayan resort town known as an adventure hub for backpacking, skiing, paragliding, and rafting.",
        "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=800&q=80",
        "hotels": [
            {"name": "Span Resort & Spa", "category": "Luxury", "rating": 4.9, "price_per_night": 15000.0, "address": "Kullu-Manali Highway", "description": "Luxury riverside resort set in the middle of pine trees and mountains.", "image_url": "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", "amenities": "Pool, Spa, Riverside Lawn, Gym, Bonfire Lounge"},
            {"name": "Solang Valley Resort", "category": "Luxury", "rating": 4.7, "price_per_night": 10000.0, "address": "Solang Valley, Manali", "description": "Overlooks snowy peaks and the Solang adventure valley.", "image_url": "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=400&q=80", "amenities": "Adventure Lounge, Spa, Fine Dining"},
            {"name": "Johnson Lodge & Spa", "category": "Mid-range", "rating": 4.6, "price_per_night": 5500.0, "address": "Siyal Road, Manali", "description": "Charming wooden chalet-style lodge close to Mall Road.", "image_url": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=400&q=80", "amenities": "Free WiFi, Spa, Famous Bar, Italian Restaurant"},
            {"name": "The Himalayan", "category": "Mid-range", "rating": 4.5, "price_per_night": 6500.0, "address": "Hadimba Road, Manali", "description": "Victorian gothic revival architecture castle hotel surrounded by orchards.", "image_url": "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", "amenities": "Pool, Castle Cafe, Orchards view"},
            {"name": "Alt Life Manali", "category": "Budget", "rating": 4.4, "price_per_night": 900.0, "address": "Old Manali, Manali", "description": "Cozy co-working hostel next to the Beas river.", "image_url": "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=400&q=80", "amenities": "Free WiFi, Cafe, Co-working spaces, Bonfire Nights"}
        ],
        "attractions": [
            {"name": "Solang Valley", "rating": 4.8, "entry_fee": "Free", "timings": "9:00 AM - 6:00 PM", "duration": "4 Hours", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=400&q=80", "description": "Famed for paragliding, zorbing, and quad-biking in summer, and skiing in winter.", "category": "Adventure Valley", "latitude": 32.3164, "longitude": 77.1611, "popularity_score": 9.8},
            {"name": "Hadimba Temple", "rating": 4.6, "entry_fee": "Free", "timings": "8:00 AM - 6:00 PM", "duration": "1 Hour", "image_url": "https://images.unsplash.com/photo-1588668214407-6db952701b57?auto=format&fit=crop&w=400&q=80", "description": "A wooden pagoda-style temple dedicated to Goddess Hadimba, surrounded by cedar forests.", "category": "Temple", "latitude": 32.2472, "longitude": 77.1702, "popularity_score": 9.4},
            {"name": "Rohtang Pass", "rating": 4.9, "entry_fee": "₹550 (Permit)", "timings": "6:00 AM - 5:00 PM", "duration": "5 Hours", "image_url": "https://images.unsplash.com/photo-1588668214407-6db952701b57?auto=format&fit=crop&w=400&q=80", "description": "A high-altitude snow pass linking Kullu and Lahaul valleys with panoramic glacial views.", "category": "Mountain Pass", "latitude": 32.3712, "longitude": 77.2396, "popularity_score": 9.9},
            {"name": "Old Manali", "rating": 4.5, "entry_fee": "Free", "timings": "24 Hours", "duration": "2.5 Hours", "image_url": "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=400&q=80", "description": "Quaint village neighborhood with wooden houses, hippie cafes, and organic shops.", "category": "Cultural Neighborhood", "latitude": 32.2548, "longitude": 77.1788, "popularity_score": 8.9},
            {"name": "Jogini Waterfalls", "rating": 4.7, "entry_fee": "Free", "timings": "9:00 AM - 5:00 PM", "duration": "3 Hours", "image_url": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80", "description": "A beautiful waterfall reached via a scenic pine forest trek from Vashisht village.", "category": "Waterfall Trek", "latitude": 32.2689, "longitude": 77.1991, "popularity_score": 9.1}
        ],
        "food_guide": {
            "name": "Siddu & Trout Fish",
            "is_veg": "Non-Veg Available",
            "must_try": "Siddu, a steamed wheat flour bread stuffed with poppy seeds, served with ghee, along with Kullu trout fish pan-fried with herbs.",
            "restaurants": "Cafe 1947, Johnson's Cafe",
            "image_url": "https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?auto=format&fit=crop&w=450&q=80"
        },
        "culture_rule": {
            "festivals": "Winter Carnival, Dussehra Kullu Festival",
            "traditions": "Himachali Nati folk dance, traditional wooden architecture styles",
            "language": "Hindi, Pahari, English",
            "currency": "Indian Rupee (INR)",
            "etiquette": "Respect local Himalayan nature and keep the mountain trails litter-free.",
            "dress_code": "Always carry warm layers. Dress conservatively around ancient wooden shrines."
        },
        "hidden_gem": {
            "title": "Sajla Waterfall & Cafe",
            "description": "A peaceful secluded waterfall hidden in a village valley offering Cafe tables placed directly in the running stream.",
            "category": "Hidden Valley Cafe",
            "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80"
        }
    },
    {
        "title": "Shimla, Himachal Pradesh",
        "country": "India",
        "location": "Himachal Pradesh",
        "rating": 4.6,
        "ai_score": 93,
        "budget_range": "₹3,500 / day",
        "weather_temp": "18°C Mild",
        "best_season": "Oct - Jun",
        "description": "The summer capital of British India, Shimla is a gorgeous hill station featuring Tudor-style cottages, pedestrian malls, and snow peaks.",
        "image_url": "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=800&q=80",
        "hotels": [
            {"name": "Wildflower Hall, An Oberoi Resort", "category": "Luxury", "rating": 5.0, "price_per_night": 28000.0, "address": "Chharabra, Shimla", "description": "Stunning luxury resort sitting at 8,250 feet with indoor and outdoor heated pools.", "image_url": "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", "amenities": "Pool, Spa, Mountain View Jacuzzi, Forest Walk trails, Gym"},
            {"name": "The Oberoi Cecil", "category": "Luxury", "rating": 4.9, "price_per_night": 18000.0, "address": "Chaura Maidan, Shimla", "description": "Historic grand heritage hotel with colonial-style interiors.", "image_url": "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=400&q=80", "amenities": "Pool, Spa, Fireplace Lounge, Kids Club"},
            {"name": "Hotel Willow Banks", "category": "Mid-range", "rating": 4.4, "price_per_night": 7000.0, "address": "Mall Road, Shimla", "description": "Modern boutique hotel offering views of the Shimla valley.", "image_url": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=400&q=80", "amenities": "Free WiFi, Bar, Spa, Roof-top Restaurant"},
            {"name": "Clarkes Hotel", "category": "Mid-range", "rating": 4.6, "price_per_night": 8500.0, "address": "Mall Road, Shimla", "description": "Heritage hotel dating back to the colonial era, offering quiet comfort.", "image_url": "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", "amenities": "Restaurant, Garden Bar, Room Service"},
            {"name": "Hosteller Shimla", "category": "Budget", "rating": 4.2, "price_per_night": 1000.0, "address": "Near Victory Tunnel, Shimla", "description": "Backpacker hostel featuring wooden architecture and mountain balconies.", "image_url": "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=400&q=80", "amenities": "Free WiFi, Cafe, Common Lounges, Social events"}
        ],
        "attractions": [
            {"name": "The Ridge & Mall Road", "rating": 4.7, "entry_fee": "Free", "timings": "24 Hours", "duration": "3 Hours", "image_url": "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=400&q=80", "description": "Bustling colonial pedestrian street with shops, Christ Church, and valley vistas.", "category": "Colonial Mall", "latitude": 31.1044, "longitude": 77.1741, "popularity_score": 9.8},
            {"name": "Jakhoo Temple Peak", "rating": 4.5, "entry_fee": "Free", "timings": "6:00 AM - 8:00 PM", "duration": "1.5 Hours", "image_url": "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=400&q=80", "description": "Highest peak in Shimla, featuring a giant 108ft Hanuman statue and friendly monkeys.", "category": "Temple Peak", "latitude": 31.1012, "longitude": 77.1855, "popularity_score": 9.2},
            {"name": "Kalka-Shimla Toy Train", "rating": 4.9, "entry_fee": "₹300", "timings": "Scheduled departures", "duration": "5 Hours", "image_url": "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=400&q=80", "description": "A UNESCO heritage railway climbing through tunnels and mountain pine forests.", "category": "Heritage Train", "latitude": 31.1015, "longitude": 77.1598, "popularity_score": 9.9},
            {"name": "Kufri Adventure Park", "rating": 4.4, "entry_fee": "₹250", "timings": "9:00 AM - 5:00 PM", "duration": "3 Hours", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=400&q=80", "description": "Hill station offering pony rides, adventure trails, snow slopes, and a mini zoo.", "category": "Adventure Point", "latitude": 31.1009, "longitude": 77.2736, "popularity_score": 8.7},
            {"name": "Viceregal Lodge", "rating": 4.6, "entry_fee": "₹150", "timings": "9:30 AM - 5:00 PM", "duration": "2 Hours", "image_url": "https://images.unsplash.com/photo-1588668214407-6db952701b57?auto=format&fit=crop&w=400&q=80", "description": "An imperial jacobean structure that housed the Viceroy of India, containing gardens and historic archives.", "category": "Colonial Mansion", "latitude": 31.1028, "longitude": 77.1422, "popularity_score": 9.0}
        ],
        "food_guide": {
            "name": "Chha Gosht & Himachali Dham",
            "is_veg": "Veg & Non-Veg",
            "must_try": "Himachali Dham, a festive slow-cooked platter of rice, lentils, madra (curd chickpeas), and sweet rice, or Chha Gosht (spiced buttermilk mutton).",
            "restaurants": "Ashiana Goofa, Baljee's",
            "image_url": "https://images.unsplash.com/photo-1532636875304-0c8fe119aba9?auto=format&fit=crop&w=450&q=80"
        },
        "culture_rule": {
            "festivals": "Summer Festival, Ice Skating Carnival",
            "traditions": "Pahari craft weaving, traditional wooden architecture styles",
            "language": "Hindi, Pahari, English",
            "currency": "Indian Rupee (INR)",
            "etiquette": "Pedestrian paths on the Mall Road are zero-litter zones. Keep volume low.",
            "dress_code": "Casual and warm layers. Decent clothing in the heritage halls."
        },
        "hidden_gem": {
            "title": "Chharabra Forest Trail",
            "description": "A peaceful pine forest hiking trail leading to scenic mountain viewpoints away from the main tourist crowds.",
            "category": "Nature Trail",
            "image_url": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80"
        }
    },
    {
        "title": "North Goa, Goa",
        "country": "India",
        "location": "Goa",
        "rating": 4.8,
        "ai_score": 97,
        "budget_range": "₹3,000 / day",
        "weather_temp": "28°C Tropical",
        "best_season": "Nov - Feb",
        "description": "Famous for pristine sandy beaches, colonial Portuguese forts, bustling flea markets, and vibrant seaside nightlife.",
        "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
        "hotels": [
            {"name": "W Goa", "category": "Luxury", "rating": 4.9, "price_per_night": 20000.0, "address": "Vagator Beach, Goa", "description": "Super chic luxury resort offering dramatic beach sunset views.", "image_url": "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", "amenities": "Pool, Rock Pool Bar, Spa, Gym, Beach access"},
            {"name": "Taj Holiday Village Resort & Spa", "category": "Luxury", "rating": 4.8, "price_per_night": 16000.0, "address": "Candolim, Goa", "description": "Portuguese-Goan style cottages spread across beachside gardens.", "image_url": "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=400&q=80", "amenities": "Pool, Spa, Beach dining, Kids activities"},
            {"name": "Resort Rio", "category": "Mid-range", "rating": 4.5, "price_per_night": 7500.0, "address": "Arpora, Goa", "description": "Deluxe resort near Baga beach overlooking the saltpans and river.", "image_url": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=400&q=80", "amenities": "Free WiFi, Pool, Spa, Kids play area"},
            {"name": "Lar Amorosa Boutique Hotel", "category": "Mid-range", "rating": 4.6, "price_per_night": 5000.0, "address": "Sangolda, Goa", "description": "Charming colonial Portuguese style villa hotel offering heritage stays.", "image_url": "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", "amenities": "Free WiFi, Pool, Heritage rooms, Cafe"},
            {"name": "Jungle by Hosteworld Vagator", "category": "Budget", "rating": 4.4, "price_per_night": 1000.0, "address": "Vagator, Goa", "description": "Social jungle-themed hostel near Vagator beach with garden cafes.", "image_url": "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=400&q=80", "amenities": "Free WiFi, Garden Bar, Swimming pool, Social parties"}
        ],
        "attractions": [
            {"name": "Anjuna Beach & Flea Market", "rating": 4.6, "entry_fee": "Free", "timings": "9:00 AM - 6:00 PM (Wednesdays)", "duration": "3 Hours", "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80", "description": "Bustling Wednesday market selling ethnic crafts, spices, and beach clothing.", "category": "Beach Market", "latitude": 15.5806, "longitude": 73.7424, "popularity_score": 9.6},
            {"name": "Fort Aguada", "rating": 4.5, "entry_fee": "Free", "timings": "9:30 AM - 6:00 PM", "duration": "1.5 Hours", "image_url": "https://images.unsplash.com/photo-1579441113645-ec7ad1ee6b1d?auto=format&fit=crop&w=400&q=80", "description": "A well-preserved 17th-century Portuguese lighthouse and fort overlooking the Arabian Sea.", "category": "Colonial Fort", "latitude": 15.4924, "longitude": 73.7735, "popularity_score": 9.4},
            {"name": "Baga Beach Water Sports", "rating": 4.7, "entry_fee": "Varies by ride", "timings": "9:00 AM - 6:00 PM", "duration": "2.5 Hours", "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80", "description": "Famous beach hub offering parasailing, jet skiing, banana boat rides, and seaside shacks.", "category": "Beach Sports", "latitude": 15.5553, "longitude": 73.7517, "popularity_score": 9.7},
            {"name": "Basilica of Bom Jesus", "rating": 4.8, "entry_fee": "Free", "timings": "9:00 AM - 6:30 PM", "duration": "1.5 Hours", "image_url": "https://images.unsplash.com/photo-1579441113645-ec7ad1ee6b1d?auto=format&fit=crop&w=400&q=80", "description": "A UNESCO world heritage site containing the mortal remains of St. Francis Xavier.", "category": "Heritage Church", "latitude": 15.5009, "longitude": 73.9116, "popularity_score": 9.5},
            {"name": "Chapora Fort Cliff", "rating": 4.4, "entry_fee": "Free", "timings": "9:30 AM - 5:30 PM", "duration": "1.5 Hours", "image_url": "https://images.unsplash.com/photo-1579441113645-ec7ad1ee6b1d?auto=format&fit=crop&w=400&q=80", "description": "Famous sunset cliff viewpoint overlook overlooking Chapora river and Vagator beach.", "category": "Colonial Fort", "latitude": 15.6062, "longitude": 73.7348, "popularity_score": 9.0}
        ],
        "food_guide": {
            "name": "Goan Fish Curry & Bebinca",
            "is_veg": "Non-Veg Available",
            "must_try": "Goan fish curry rice cooked with coconut milk and spices, followed by Bebinca (traditional 7-layer baked dessert).",
            "restaurants": "Fisherman's Wharf, Curlies Beach Shack",
            "image_url": "https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?auto=format&fit=crop&w=450&q=80"
        },
        "culture_rule": {
            "festivals": "Goa Carnival, Shigmo Spring Festival, Sunburn",
            "traditions": "Fado singing influences, Portuguese-influenced folk music",
            "language": "Konkani, Hindi, Portuguese, English",
            "currency": "Indian Rupee (INR)",
            "etiquette": "Avoid taking pictures of beachgoers without permission. Always wear swimsuits only on the beach.",
            "dress_code": "Casual beach clothes; cover shoulders when visiting Old Goa cathedrals."
        },
        "hidden_gem": {
            "title": "Arambol Sweet Water Lake",
            "description": "A peaceful green fresh-water lagoon hidden behind Arambol beach, offering healing clay mud cliffs.",
            "category": "Hidden Lagoon",
            "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80"
        }
    },
    {
        "title": "South Goa, Goa",
        "country": "India",
        "location": "Goa",
        "rating": 4.7,
        "ai_score": 94,
        "budget_range": "₹3,500 / day",
        "weather_temp": "28°C Tropical",
        "best_season": "Nov - Feb",
        "description": "Known for quiet beaches, upscale luxury resorts, historic temples, and scenic waterfalls like Dudhsagar.",
        "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
        "hotels": [
            {"name": "The Leela Goa", "category": "Luxury", "rating": 5.0, "price_per_night": 22000.0, "address": "Mobor Beach, Cavelossim", "description": "Ultra luxury resort nestled in 75 acres of lush gardens and lagoons along the river Beas and Mobor beach.", "image_url": "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", "amenities": "Pool, Spa, Golf course, Private Beach, Fine Dining"},
            {"name": "Taj Exotica Resort & Spa, Goa", "category": "Luxury", "rating": 4.9, "price_per_night": 18000.0, "address": "Benaulim, Goa", "description": "Mediterranean style luxury villas facing the Arabian Sea.", "image_url": "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=400&q=80", "amenities": "Pool, Spa, Tennis courts, Beach access"},
            {"name": "Kenilworth Resort & Spa", "category": "Mid-range", "rating": 4.5, "price_per_night": 8000.0, "address": "Utorda Beach, Salcete", "description": "Upscale family resort featuring a massive outdoor pool slides.", "image_url": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=400&q=80", "amenities": "Free WiFi, Water slides, Spa, Beach dining"},
            {"name": "Alila Diwa Goa", "category": "Mid-range", "rating": 4.6, "price_per_night": 9500.0, "address": "Majorda, Goa", "description": "Boutique resort framed by paddy fields, offering a tranquil infinity pool.", "image_url": "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", "amenities": "Infinity Pool, Spa, Kids club, Cinema zone"},
            {"name": "Summer by the Hosteller Palolem", "category": "Budget", "rating": 4.3, "price_per_night": 1100.0, "address": "Palolem, Goa", "description": "Charming beach-side backpacker hostel close to Palolem beach.", "image_url": "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=400&q=80", "amenities": "Free WiFi, Cafe, Social activities, Kayak hire"}
        ],
        "attractions": [
            {"name": "Palolem Beach", "rating": 4.8, "entry_fee": "Free", "timings": "24 Hours", "duration": "4 Hours", "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80", "description": "A crescent-shaped beach famous for calm waters, dolphin sightseeing, and colorful huts.", "category": "Beach", "latitude": 15.0102, "longitude": 74.0232, "popularity_score": 9.8},
            {"name": "Dudhsagar Waterfalls", "rating": 4.9, "entry_fee": "₹400 (Jeep safari)", "timings": "9:00 AM - 4:30 PM", "duration": "5 Hours", "image_url": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80", "description": "A magnificent four-tiered waterfall cascading down the mountain rocks like milk.", "category": "Waterfall Trek", "latitude": 15.3144, "longitude": 74.3135, "popularity_score": 9.9},
            {"name": "Colva Beach shacks", "rating": 4.4, "entry_fee": "Free", "timings": "24 Hours", "duration": "2.5 Hours", "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80", "description": "White sand beach dotted with shacks selling fresh seafood and cocktails.", "category": "Beach Shack", "latitude": 15.2764, "longitude": 73.9117, "popularity_score": 9.0},
            {"name": "Cabo de Rama Fort", "rating": 4.6, "entry_fee": "Free", "timings": "9:00 AM - 5:30 PM", "duration": "2 Hours", "image_url": "https://images.unsplash.com/photo-1579441113645-ec7ad1ee6b1d?auto=format&fit=crop&w=400&q=80", "description": "Historic cliff fort built by local kings and renovated by Portuguese, offering cliffs view.", "category": "Colonial Fort", "latitude": 15.0889, "longitude": 73.9189, "popularity_score": 9.1},
            {"name": "Cotigao Wildlife Sanctuary", "rating": 4.3, "entry_fee": "₹100", "timings": "7:00 AM - 5:30 PM", "duration": "3 Hours", "image_url": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80", "description": "Lush forest trails with treetop watchtowers, home to flying squirrels and leopards.", "category": "Wildlife Park", "latitude": 14.9812, "longitude": 74.1245, "popularity_score": 8.5}
        ],
        "food_guide": {
            "name": "Prawn Balchao & Pork Vindaloo",
            "is_veg": "Non-Veg Available",
            "must_try": "Prawn Balchao (spicy pickled prawn curry) or Pork Vindaloo (vinegar-marinated spicy meat) served with red rice.",
            "restaurants": "Martin's Corner, Zeebop by the Sea",
            "image_url": "https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?auto=format&fit=crop&w=450&q=80"
        },
        "culture_rule": {
            "festivals": "Vasco Saptah Festival, Sao Joao Festival",
            "traditions": "Traditional clay pottery crafts, fishing village music and dances",
            "language": "Konkani, Marathi, English",
            "currency": "Indian Rupee (INR)",
            "etiquette": "South Goa is peaceful; respect local residents and do not play loud music on beaches.",
            "dress_code": "Decent beach wear. Casual clothing in forts and sanctuaries."
        },
        "hidden_gem": {
            "title": "Cola Beach Blue Lagoon",
            "description": "A scenic hidden beach featuring a fresh-water blue lagoon and tropical palm forest borders.",
            "category": "Secret Lagoon",
            "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80"
        }
    },
    {
        "title": "Munnar, Kerala",
        "country": "India",
        "location": "Kerala",
        "rating": 4.8,
        "ai_score": 96,
        "budget_range": "₹3,000 / day",
        "weather_temp": "17°C Cool",
        "best_season": "Sep - May",
        "description": "A tranquil hill station famed for tea plantations, mist-covered valleys, winding roads, and rich wildlife sanctuaries.",
        "image_url": "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
        "hotels": [
            {"name": "Windermere Estate", "category": "Luxury", "rating": 4.9, "price_per_night": 12000.0, "address": "Attukad Waterfall Rd, Munnar", "description": "Heritage estate stay set in 55 acres of tea, cardamom, and coffee plantations.", "image_url": "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", "amenities": "Tea garden tours, Plantation View deck, Restaurant, Library"},
            {"name": "Fragrant Nature Munnar", "category": "Luxury", "rating": 4.8, "price_per_night": 11000.0, "address": "Pothamedu, Munnar", "description": "Luxury resort offering cozy fireplaces and panoramic views of the mist-clad hills.", "image_url": "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=400&q=80", "amenities": "Pool, Spa, Fireplace Lounge, Gym"},
            {"name": "Blanket Hotel & Spa", "category": "Mid-range", "rating": 4.6, "price_per_night": 8000.0, "address": "Attukad Waterfall Road, Munnar", "description": "Luxury eco-friendly resort overlooking the Attukad waterfalls.", "image_url": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=400&q=80", "amenities": "Infinity Pool, Spa, Yoga center, Organic Dining"},
            {"name": "Tea County Munnar", "category": "Mid-range", "rating": 4.4, "price_per_night": 6000.0, "address": "KTDC, Munnar", "description": "Spacious colonial-style cottages sitting on a hillock.", "image_url": "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", "amenities": "Free WiFi, Bar, Spa, Ayurveda Massage"},
            {"name": "Zostel Munnar", "category": "Budget", "rating": 4.5, "price_per_night": 1000.0, "address": "Chinnakanal, Munnar", "description": "Vibrant and aesthetic container hostel overlooking the tea gardens.", "image_url": "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=400&q=80", "amenities": "Free WiFi, Common Balconies, Cafe, Bonfire area"}
        ],
        "attractions": [
            {"name": "Eravikulam National Park", "rating": 4.8, "entry_fee": "₹200", "timings": "7:30 AM - 4:00 PM", "duration": "3 Hours", "image_url": "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=400&q=80", "description": "Home to the endangered Nilgiri Tahr (wild mountain goat) and Neelakurinji flowers.", "category": "Wildlife Park", "latitude": 10.1512, "longitude": 77.0798, "popularity_score": 9.8},
            {"name": "Mattupetty Dam & Lake", "rating": 4.5, "entry_fee": "Free (Boating extra)", "timings": "9:00 AM - 5:30 PM", "duration": "1.5 Hours", "image_url": "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=400&q=80", "description": "Storage concrete gravity dam with boating and scenic valley viewpoints.", "category": "Valley Lake", "latitude": 10.1062, "longitude": 77.1245, "popularity_score": 9.0},
            {"name": "Tea Museum Munnar", "rating": 4.6, "entry_fee": "₹150", "timings": "9:00 AM - 5:00 PM", "duration": "1.5 Hours", "image_url": "https://images.unsplash.com/photo-1588668214407-6db952701b57?auto=format&fit=crop&w=400&q=80", "description": "Displays the history of Munnar's tea production, traditional machines, and tea tastings.", "category": "Museum", "latitude": 10.0912, "longitude": 77.0512, "popularity_score": 9.2},
            {"name": "Anamudi Peak Trek", "rating": 4.7, "entry_fee": "₹300", "timings": "Scheduled treks", "duration": "4 Hours", "image_url": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80", "description": "The highest peak in South India, offering mist-covered panoramic views.", "category": "Mountain Peak", "latitude": 10.1691, "longitude": 77.0617, "popularity_score": 9.4},
            {"name": "Echo Point Munnar", "rating": 4.3, "entry_fee": "₹50", "timings": "9:00 AM - 5:30 PM", "duration": "1 Hour", "image_url": "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=400&q=80", "description": "Scenic confluence of three mountain streams, famous for natural echoes.", "category": "Nature Point", "latitude": 10.1248, "longitude": 77.1517, "popularity_score": 8.7}
        ],
        "food_guide": {
            "name": "Kerala Parotta & Chicken Stew",
            "is_veg": "Non-Veg Available",
            "must_try": "Flaky layered flatbread (Parotta) served with chicken stew cooked in coconut milk and spices, or traditional banana leaf Sadhya meal.",
            "restaurants": "Rapsy Restaurant, Saravana Bhavan",
            "image_url": "https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?auto=format&fit=crop&w=450&q=80"
        },
        "culture_rule": {
            "festivals": "Onam, Vishu, Tea Harvest Festivals",
            "traditions": "Classical Kathakali dance plays, martial arts (Kalaripayattu)",
            "language": "Malayalam, Tamil, English",
            "currency": "Indian Rupee (INR)",
            "etiquette": "Avoid plucking tea leaves without permission from estate managers.",
            "dress_code": "Casual comfortable layers. Cover shoulders in temples."
        },
        "hidden_gem": {
            "title": "Lockhart Gap Viewpoint",
            "description": "A secluded mountain pass offering breathtaking views of deep tea valleys and cloud layers.",
            "category": "Secret Valley View",
            "image_url": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80"
        }
    },
    {
        "title": "Alleppey, Kerala",
        "country": "India",
        "location": "Kerala",
        "rating": 4.9,
        "ai_score": 97,
        "budget_range": "₹4,500 / day",
        "weather_temp": "27°C Tropical",
        "best_season": "Sep - Mar",
        "description": "Known as the Venice of the East, Alleppey is famous for its intricate network of backwaters, houseboats, and beach views.",
        "image_url": "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80",
        "hotels": [
            {"name": "Kumarakom Lake Resort", "category": "Luxury", "rating": 5.0, "price_per_night": 25000.0, "address": "Kumarakom, near Alleppey", "description": "Ultra luxury heritage resort with winding swimming pool lagoons and houseboat cruises.", "image_url": "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", "amenities": "Pool, Spa, Houseboat Dinner, Heritage Villas, Gym"},
            {"name": "Vasundhara Sarovar Premiere", "category": "Luxury", "rating": 4.8, "price_per_night": 14000.0, "address": "Vayalar, Alleppey", "description": "Upscale luxury resort set on the banks of Vembanad lake.", "image_url": "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=400&q=80", "amenities": "Pool, Spa, Lakeside boat cruise, Gym"},
            {"name": "Lemon Tree Vembanad Lake Resort", "category": "Mid-range", "rating": 4.5, "price_per_night": 8000.0, "address": "Muhamma, Alleppey", "description": "Comfortable lakeside resort with infinity pool facing backwaters.", "image_url": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=400&q=80", "amenities": "Infinity Pool, Spa, Cafe, Room Service"},
            {"name": "Lake Palace Resort", "category": "Mid-range", "rating": 4.6, "price_per_night": 9000.0, "address": "Chungam, Alleppey", "description": "Eco friendly lakeside resort built adjacent to the backwaters.", "image_url": "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", "amenities": "Free WiFi, Pool, Spa, Boating"},
            {"name": "Zostel Alleppey", "category": "Budget", "rating": 4.4, "price_per_night": 1000.0, "address": "Alleppey Beach Rd, Alleppey", "description": "Vibrant and colorfully painted hostel situated right in front of the beach.", "image_url": "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=400&q=80", "amenities": "Free WiFi, Beach View rooftop, Cafe, Canoe tours"}
        ],
        "attractions": [
            {"name": "Alappuzha Backwaters & Houseboat", "rating": 4.9, "entry_fee": "₹5,000 (Houseboat rent)", "timings": "24 Hours (Boating)", "duration": "5 Hours", "image_url": "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=400&q=80", "description": "Traditional wooden houseboats (Kettuvallam) cruising through palm-fringed canals.", "category": "Backwaters Canal", "latitude": 9.4981, "longitude": 76.3388, "popularity_score": 9.9},
            {"name": "Alleppey Beach & Pier", "rating": 4.4, "entry_fee": "Free", "timings": "24 Hours", "duration": "2 Hours", "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80", "description": "Scenic beach featuring an ancient 137-year-old wooden pier extending into the sea.", "category": "Beach", "latitude": 9.4892, "longitude": 76.3124, "popularity_score": 9.0},
            {"name": "Kuttanad Rice Fields", "rating": 4.6, "entry_fee": "Free", "timings": "6:00 AM - 6:00 PM", "duration": "2.5 Hours", "image_url": "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=400&q=80", "description": "Known as the Rice Bowl of Kerala, featuring vast green paddies cultivated below sea level.", "category": "Agriculture Plain", "latitude": 9.4212, "longitude": 76.3889, "popularity_score": 9.2},
            {"name": "Ambalappuzha Sri Krishna Temple", "rating": 4.5, "entry_fee": "Free", "timings": "5:00 AM - 8:30 PM", "duration": "1 Hour", "image_url": "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=400&q=80", "description": "Historic Hindu temple built in typical Kerala architectural style, famous for sweet rice pudding.", "category": "Temple", "latitude": 9.3812, "longitude": 76.3667, "popularity_score": 8.8},
            {"name": "Alleppey Lighthouse", "rating": 4.3, "entry_fee": "₹50", "timings": "3:00 PM - 5:00 PM", "duration": "1 Hour", "image_url": "https://images.unsplash.com/photo-1579441113645-ec7ad1ee6b1d?auto=format&fit=crop&w=400&q=80", "description": "Red-and-white striped beacon lighthouse offering views of the Arabian Sea.", "category": "Lighthouse Point", "latitude": 9.4901, "longitude": 76.3155, "popularity_score": 8.5}
        ],
        "food_guide": {
            "name": "Karimeen Pollichathu & Toddy",
            "is_veg": "Non-Veg Available",
            "must_try": "Pearl spot fish (Karimeen) marinated in spices and baked in banana leaves, accompanied by sweet palm sap (Toddy).",
            "restaurants": "Thaff Restaurant, Cassia Restaurant",
            "image_url": "https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?auto=format&fit=crop&w=450&q=80"
        },
        "culture_rule": {
            "festivals": "Nehru Trophy Boat Race, Aranmula Boat Race",
            "traditions": "Snake boat racing, temple percussion orchestras (Panchavadyam)",
            "language": "Malayalam, English",
            "currency": "Indian Rupee (INR)",
            "etiquette": "Wear life jackets on small canoes. Respect traditional fishermen working on the canals.",
            "dress_code": "Casual clothes; modest wear inside temple gates (men require sarong/dhoti)."
        },
        "hidden_gem": {
            "title": "Pathiramanal Island",
            "description": "A tiny beautiful birdwatcher's island accessible only by boat, containing thousands of migratory birds.",
            "category": "Secret Island",
            "image_url": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80"
        }
    },
    {
        "title": "Mussoorie, Uttarakhand",
        "country": "India",
        "location": "Uttarakhand",
        "rating": 4.6,
        "ai_score": 93,
        "budget_range": "₹3,500 / day",
        "weather_temp": "17°C Cool",
        "best_season": "Sep - Jun",
        "description": "The Queen of Hills, Mussoorie is a scenic hill station nestled in the foothills of the Garhwal Himalayan range.",
        "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=800&q=80",
        "hotels": [
            {"name": "JW Marriott Mussoorie Walnut Grove Resort", "category": "Luxury", "rating": 5.0, "price_per_night": 24000.0, "address": "Kempty Fall Road, Mussoorie", "description": "Ultra luxury resort nestled amidst valleys and walnut orchards.", "image_url": "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", "amenities": "Pool, Spa, Entertainment Arcade, Valleys view, Gym"},
            {"name": "Savoy - IHCL SeleQtions", "category": "Luxury", "rating": 4.9, "price_per_night": 17000.0, "address": "Library Chowk, Mussoorie", "description": "Historic castle-style luxury hotel dating back to the British Raj.", "image_url": "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=400&q=80", "amenities": "Pool, Historic Library, Spa, Fine Dining"},
            {"name": "The Savoy Pines", "category": "Mid-range", "rating": 4.5, "price_per_night": 6500.0, "address": "Mall Road, Mussoorie", "description": "Boutique lodge surrounded by pine forests.", "image_url": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=400&q=80", "amenities": "Free WiFi, Restaurant, Pine View deck"},
            {"name": "Jaypee Residency Manor", "category": "Mid-range", "rating": 4.7, "price_per_night": 9000.0, "address": "Barlowganj, Mussoorie", "description": "Resort sitting on a hilltop ridge offering 360-degree panoramic valley views.", "image_url": "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", "amenities": "Free WiFi, Spa, Indoor Pool, Gardens"},
            {"name": "The Hosteller Mussoorie", "category": "Budget", "rating": 4.3, "price_per_night": 1000.0, "address": "Picture Palace Mall Rd, Mussoorie", "description": "Backpacker hostel close to Mall road featuring cozy library and terrace.", "image_url": "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=400&q=80", "amenities": "Free WiFi, Cafe, Common Lounges, Social events"}
        ],
        "attractions": [
            {"name": "Kempty Falls", "rating": 4.4, "entry_fee": "Free (Ropeway ₹150)", "timings": "8:00 AM - 5:00 PM", "duration": "3 Hours", "image_url": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80", "description": "A historic high-altitude waterfall cascading into a giant swimming pool area.", "category": "Waterfall", "latitude": 30.4901, "longitude": 78.0267, "popularity_score": 9.6},
            {"name": "Lal Tibba Scenic Point", "rating": 4.6, "entry_fee": "₹50 (Telescope)", "timings": "6:00 AM - 7:00 PM", "duration": "1.5 Hours", "image_url": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80", "description": "Highest point in Mussoorie, offering views of snowy Himalayan ranges via binoculars.", "category": "Viewpoint Peak", "latitude": 30.4564, "longitude": 78.0989, "popularity_score": 9.2},
            {"name": "Gun Hill Cable Car", "rating": 4.5, "entry_fee": "₹150 (Ropeway)", "timings": "9:00 AM - 7:00 PM", "duration": "1.5 Hours", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=400&q=80", "description": "Volcanic hill peak reached by a scenic cable car ride, offering bird's eye city view.", "category": "Cable Car Hill", "latitude": 30.4599, "longitude": 78.0764, "popularity_score": 9.0},
            {"name": "Cloud's End Forest", "rating": 4.7, "entry_fee": "₹50", "timings": "9:00 AM - 6:00 PM", "duration": "2.5 Hours", "image_url": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80", "description": "Vast patch of thick oak and deodar forests marking the geographical end of Mussoorie.", "category": "Nature Forest", "latitude": 30.4688, "longitude": 78.0124, "popularity_score": 8.9},
            {"name": "Mussoorie Mall Road", "rating": 4.3, "entry_fee": "Free", "timings": "24 Hours", "duration": "2 Hours", "image_url": "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=400&q=80", "description": "Pedestrian colonial shopping street lined with cafes, handicraft shops, and game arcades.", "category": "Shopping Street", "latitude": 30.4589, "longitude": 78.0788, "popularity_score": 9.5}
        ],
        "food_guide": {
            "name": "Garhwali Aloo ke Gutke & Momos",
            "is_veg": "Veg & Non-Veg",
            "must_try": "Aloo ke Gutke (pan-fried Himalayan potatoes with spices) or authentic steamed Tibetan Momos and Thukpa noodle soup.",
            "restaurants": "Lovely Omelette Centre, Kalsang Friends Corner",
            "image_url": "https://images.unsplash.com/photo-1532636875304-0c8fe119aba9?auto=format&fit=crop&w=450&q=80"
        },
        "culture_rule": {
            "festivals": "Phool Dei Spring Festival, Garhwal Literature Festival",
            "traditions": "Garhwali folk dances (Jhora, Choliya), mountain weaving styles",
            "language": "Hindi, Garhwali, English",
            "currency": "Indian Rupee (INR)",
            "etiquette": "Avoid calling out loudly. Do not throw plastics on the mountain roads.",
            "dress_code": "Casual clothes; warm jackets are required during evening temperatures."
        },
        "hidden_gem": {
            "title": "Sir George Everest's House",
            "description": "Historic estate and laboratory of India's Surveyor General, offering mountain ridge hiking paths.",
            "category": "Historic Peak",
            "image_url": "https://images.unsplash.com/photo-1588668214407-6db952701b57?auto=format&fit=crop&w=400&q=80"
        }
    },
    {
        "title": "Nainital, Uttarakhand",
        "country": "India",
        "location": "Uttarakhand",
        "rating": 4.7,
        "ai_score": 94,
        "budget_range": "₹3,500 / day",
        "weather_temp": "18°C Mild",
        "best_season": "Sep - Jun",
        "description": "A beautiful Himalayan lake town, Nainital is centered around a pear-shaped volcanic emerald lake (Naini Lake).",
        "image_url": "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=800&q=80",
        "hotels": [
            {"name": "The Naini Retreat", "category": "Luxury", "rating": 4.9, "price_per_night": 14000.0, "address": "Ayarpatta Slopes, Nainital", "description": "Tudor-style luxury boutique resort sitting on Ayarpatta hills.", "image_url": "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", "amenities": "Pool, Spa, Heritage Restaurant, Bonfire lawn, Live music"},
            {"name": "Manu Maharani", "category": "Luxury", "rating": 4.8, "price_per_night": 12000.0, "address": "Mallital, Nainital", "description": "Overlooks the Naini Lake, offering luxury and modern comfort.", "image_url": "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=400&q=80", "amenities": "Pool, Spa, Lakeview Bar, Gym"},
            {"name": "Balrampur House", "category": "Mid-range", "rating": 4.6, "price_per_night": 7500.0, "address": "Mallital, Nainital", "description": "Heritage French-style palace hotel belonging to the former Maharaja of Balrampur.", "image_url": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=400&q=80", "amenities": "Free WiFi, Heritage gardens, Royal dining"},
            {"name": "Alka The Lake Side Hotel", "category": "Mid-range", "rating": 4.5, "price_per_night": 6000.0, "address": "Mall Road, Nainital", "description": "Contemporary lakeside hotel right on Mall Road.", "image_url": "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", "amenities": "Free WiFi, Lakeside Terrace, Jacuzzi suite"},
            {"name": "Zostel Nainital", "category": "Budget", "rating": 4.4, "price_per_night": 1100.0, "address": "Pangot Road, Nainital", "description": "Beautiful wooden cabin-style backpacker hostel nestled in pine forest.", "image_url": "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=400&q=80", "amenities": "Free WiFi, Forest Lounge, Cafe, Birdwatching tours"}
        ],
        "attractions": [
            {"name": "Naini Lake Boating", "rating": 4.8, "entry_fee": "₹400 (Yacht/Rowboat)", "timings": "6:00 AM - 6:00 PM", "duration": "1.5 Hours", "image_url": "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=400&q=80", "description": "Emerald-colored lake surrounded by steep green hills; famous for yacht rides.", "category": "Lake", "latitude": 29.3803, "longitude": 79.4636, "popularity_score": 9.9},
            {"name": "Naina Devi Temple", "rating": 4.7, "entry_fee": "Free", "timings": "5:00 AM - 9:00 PM", "duration": "1 Hour", "image_url": "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=400&q=80", "description": "Historic shakti peeth Hindu temple situated on the northern bank of Naini Lake.", "category": "Temple", "latitude": 29.3924, "longitude": 79.4612, "popularity_score": 9.5},
            {"name": "Snow View Point Cable Car", "rating": 4.5, "entry_fee": "₹300 (Ropeway)", "timings": "10:00 AM - 5:00 PM", "duration": "2 Hours", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=400&q=80", "description": "Peak offering sights of Nanda Devi and Trishul glaciers, reached via ropeway.", "category": "Cable Car Peak", "latitude": 29.3909, "longitude": 79.4589, "popularity_score": 9.1},
            {"name": "Eco Cave Gardens", "rating": 4.4, "entry_fee": "₹100", "timings": "9:30 AM - 5:30 PM", "duration": "2 Hours", "image_url": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80", "description": "Interconnected rocky caves and hanging gardens representing wild animal shapes.", "category": "Nature Caves", "latitude": 29.3967, "longitude": 79.4512, "popularity_score": 8.8},
            {"name": "Tiffin Top Peak Hike", "rating": 4.6, "entry_fee": "Free", "timings": "8:00 AM - 6:00 PM", "duration": "3 Hours", "image_url": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80", "description": "Hill viewpoint (Dorothy's Seat) offering views of Nainital and mountains.", "category": "Mountain Viewpoint", "latitude": 29.3789, "longitude": 79.4455, "popularity_score": 9.0}
        ],
        "food_guide": {
            "name": "Bhatt ki Churkani & Bal Mithai",
            "is_veg": "100% Veg",
            "must_try": "Bhatt ki Churkani (traditional black soybean lentil soup cooked with rice flour) and Bal Mithai (fudge coated in white sugar balls).",
            "restaurants": "Chandni Chowk Restaurant, Machan Restaurant",
            "image_url": "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=400&q=80"
        },
        "culture_rule": {
            "festivals": "Nanda Devi Festival, Kumaon Autumn Festival",
            "traditions": "Kumaoni Aipan floor art drawings, traditional folk songs (Hurkiya Baul)",
            "language": "Hindi, Kumaoni, English",
            "currency": "Indian Rupee (INR)",
            "etiquette": "Respect Naini Lake purity, plastic containers are strictly prohibited around lake banks.",
            "dress_code": "Casual. Heavy woolens are needed for winter periods."
        },
        "hidden_gem": {
            "title": "Pangot Forest Reserve",
            "description": "Quiet birdwatching village reserve home to over 500 species of Himalayan birds, surrounded by oak woods.",
            "category": "Secret Sanctuary",
            "image_url": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80"
        }
    }
]
