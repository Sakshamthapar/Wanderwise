import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Star,
  Heart,
  Share2,
  Compass,
  Check,
  AlertTriangle,
  TrendingUp,
  X,
  Sparkles,
  Maximize2,
  Plus,
  Phone,
  ShieldAlert,
  MapPin,
  AlertCircle,
  Utensils,
  BookOpen,
  Eye,
  ArrowLeft,
  Navigation,
  ChevronLeft,
  ChevronRight as ChevronRightIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  destinationService,
  DestinationBrief,
  DestinationDetails as DestDetailsType,
  ReviewSummary as ReviewSummaryType,
  BudgetEstimator as BudgetEstimatorType
} from '../services/destinationService';
import { useAuth } from '../hooks/useAuth';
import { wishlistService } from '../services/wishlistService';

export const DestinationDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const [details, setDetails] = useState<DestDetailsType | null>(null);
  const [reviews, setReviews] = useState<ReviewSummaryType | null>(null);
  const [budgetEst, setBudgetEst] = useState<BudgetEstimatorType | null>(null);
  const [related, setRelated] = useState<DestinationBrief[]>([]);
  const [suggestedItinerary, setSuggestedItinerary] = useState<any[]>([]);
  const [itineraryActiveDay, setItineraryActiveDay] = useState<number>(1);

  const [isSaved, setIsSaved] = useState(false);
  const [showShareToast, setShowShareToast] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Lightbox State
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeBudgetTier, setActiveBudgetTier] = useState<'budget' | 'standard' | 'luxury'>('standard');

  useEffect(() => {
    const loadDetails = async () => {
      if (!id) return;
      try {
        setIsLoading(true);
        const destId = parseInt(id);
        
        // Fetch Details, Reviews, Budgets, Itinerary in parallel
        const [data, revs, budget, allDests, itineraryData] = await Promise.all([
          destinationService.getDestinationDetails(destId),
          destinationService.getReviewsSummary(destId),
          destinationService.getBudgetEstimator(destId),
          destinationService.exploreDestinations(),
          destinationService.getSuggestedItinerary(destId).catch(() => [])
        ]);

        setDetails(data);
        setReviews(revs);
        setBudgetEst(budget);
        setSuggestedItinerary(itineraryData);
        
        // Filter nearby locations within same state or country
        const nearby = allDests.filter(d => d.id !== destId && (
          d.location.toLowerCase() === data.location.toLowerCase() || 
          d.country.toLowerCase() === data.country.toLowerCase()
        ));
        setRelated(nearby.length > 0 ? nearby : allDests.filter(d => d.id !== destId));

        // Check if destination is already wishlisted
        if (isAuthenticated) {
          try {
            const checkRes = await wishlistService.checkWishlist(destId);
            setIsSaved(checkRes.is_saved);
          } catch (chkErr) {
            console.error('Failed to check wishlist status:', chkErr);
          }
        }
      } catch (err) {
        console.error('Failed to load destination details showcase:', err);
      } finally {
        setIsLoading(false);
      }
    };
    loadDetails();
  }, [id, isAuthenticated]);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setShowShareToast(true);
    setTimeout(() => setShowShareToast(false), 2500);
  };

  const toggleSave = async () => {
    if (!isAuthenticated) {
      setToastMessage("Please Sign In to save destinations");
      setTimeout(() => setToastMessage(null), 3000);
      return;
    }
    if (!id || !details) return;
    const destId = parseInt(id);
    const prevSaved = isSaved;

    // Optimistic UI update
    setIsSaved(!prevSaved);
    setToastMessage(!prevSaved ? "Added to Wishlist" : "Removed from Wishlist");
    setTimeout(() => setToastMessage(null), 2500);

    try {
      if (!prevSaved) {
        await wishlistService.addToWishlist(destId);
      } else {
        await wishlistService.removeFromWishlist(destId);
      }
    } catch (err) {
      console.error('Failed to update wishlist status:', err);
      // Rollback on error
      setIsSaved(prevSaved);
      setToastMessage("Failed to update wishlist.");
      setTimeout(() => setToastMessage(null), 3000);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="flex flex-col items-center gap-4">
          <Compass className="w-8 h-8 text-sky-500 animate-spin" />
          <span className="text-sm font-semibold text-slate-700 dark:text-slate-350 animate-pulse">
            Compiling AI destination guides...
          </span>
        </div>
      </div>
    );
  }

  if (!details) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-6">
        <div className="glass-panel dark:glass-panel-dark max-w-md p-8 border border-slate-200/40 dark:border-slate-800/40 rounded-apple-lg text-center flex flex-col items-center gap-5 shadow-premium">
          <div className="w-14 h-14 rounded-full bg-rose-50 dark:bg-rose-950/20 flex items-center justify-center text-rose-500 border border-rose-100/30">
            <AlertCircle className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-850 dark:text-white">Destination Brief Missing</h2>
            <p className="text-xs text-slate-450 dark:text-slate-400 leading-relaxed font-light mt-1.5">
              We couldn't locate this destination profile. Return to search and try again.
            </p>
          </div>
          <Link to="/destinations" className="premium-button-primary mt-2 py-2 px-6 text-xs font-bold">
            Explore Destinations
          </Link>
        </div>
      </div>
    );
  }

  // Gallery Photos (combining hero photo and standard placeholders)
  const galleryImages = [
    details.image_url,
    'https://images.unsplash.com/photo-1537953773315-2213cdc2769c?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
  ];

  // Specific local info overrides for Bali / Santorini / Defaults
  const isGreece = details.country.toLowerCase().includes('greece') || details.title.toLowerCase().includes('santorini');
  
  const targetSafetyScore = isGreece ? 95 : 88;
  const targetCrowdLevel = isGreece ? 'High (Peaks)' : 'Moderate';
  const targetBudgetIndicator = isGreece ? '$$$' : '$$';
  const targetTemp = details.weather_temp || '24°C Breezy';

  // Nearby check listing
  const nearbyPlaces = isGreece
    ? [
        { name: 'Santorini Airport (JTR)', dist: '6.2 km', cat: 'Airport' },
        { name: 'Fira Central Bus Stop', dist: '2.5 km', cat: 'Transit' },
        { name: 'Santorini Public Clinic', dist: '1.8 km', cat: 'Hospital' },
        { name: 'Alpha Bank ATM (Fira)', dist: '200 m', cat: 'ATM' },
        { name: 'Shell Petrol Station', dist: '3.0 km', cat: 'Fuel' },
        { name: 'Akrotiri Beach', dist: '8.0 km', cat: 'Sight' }
      ]
    : [
        { name: 'Ngurah Rai Intl Airport (DPS)', dist: '12.4 km', cat: 'Airport' },
        { name: 'Kuta Central Transit Terminal', dist: '8.5 km', cat: 'Transit' },
        { name: 'BIMC Medical Center', dist: '2.1 km', cat: 'Hospital' },
        { name: 'BCA ATM (Ubud Center)', dist: '150 m', cat: 'ATM' },
        { name: 'Pertamina fuel station', dist: '1.2 km', cat: 'Fuel' },
        { name: 'Tegallalang Rice Terraces', dist: '10.5 km', cat: 'Sight' }
      ];

  // Safety advice override
  const safetyAdvice = isGreece
    ? {
        scam: 'Watch out for unregulated taxis in Oia. Always verify pricing structures beforehand.',
        solo: 'Highly safe. Main pathways are fully lit. Greek hospitality (Philoxenia) is warm.',
        women: 'Extremely safe. Safe to walk alone at night in core tourist villages.',
        numbers: 'Emergency: 112 | Tourist Police: +30 22860 22649'
      }
    : {
        scam: 'Vigilance against street money changers. Only use official authorized bank offices.',
        solo: 'Safe. Standard precautions against pickpockets around crowded beaches apply.',
        women: 'Highly safe. Use official Blue Bird cabs for night commuting.',
        numbers: 'Emergency: 112 | Tourist Helpline: +62 361 751258'
      };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen transition-colors duration-300">
      
      {/* Back link float */}
      <div className="absolute top-6 left-6 z-20">
        <button
          onClick={() => navigate('/destinations')}
          className="p-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-full shadow-premium border border-slate-200/40 dark:border-slate-800/40 hover:scale-105 transition-all text-slate-700 dark:text-slate-200 flex items-center justify-center"
          aria-label="Back to search"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
      </div>

      {/* =========================================================
          1. Cinematic Hero Section
          ========================================================= */}
      <section className="relative h-[65vh] flex items-end pb-12 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={details.image_url}
            alt={details.title}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80";
            }}
            className="w-full h-full object-cover brightness-[0.8] dark:brightness-[0.45] scale-102"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-slate-50/20 to-transparent dark:from-slate-950 dark:via-slate-950/20"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="flex flex-col gap-3 max-w-2xl text-left">
            <div className="flex flex-wrap gap-2 items-center">
              <span className="px-3 py-1 bg-sky-500 text-white rounded-full text-[10px] font-black uppercase tracking-wider shadow-sm flex items-center gap-1">
                <Star className="w-3 h-3 fill-current text-white" />
                <span>{details.rating} AI Score</span>
              </span>
              <span className="px-3 py-1 bg-white/90 dark:bg-slate-900/95 backdrop-blur-md rounded-full text-slate-800 dark:text-slate-200 text-[10px] font-bold shadow-sm uppercase tracking-wider">
                {details.location}
              </span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black text-slate-850 dark:text-white tracking-tight leading-none">
              {details.title}
            </h1>
            <p className="text-sm font-light text-slate-650 dark:text-slate-300 drop-shadow-sm leading-relaxed">
              Explore attractions, culinary guides, cultural values, and secret spots in {details.country}.
            </p>
            
            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 mt-3 text-xs w-full max-w-lg">
              <div className="bg-white/70 dark:bg-slate-900/70 backdrop-blur-sm border border-slate-200/35 dark:border-slate-800/35 p-3 rounded-apple flex flex-col">
                <span className="text-[9px] uppercase font-bold text-slate-400">Weather</span>
                <span className="font-extrabold text-slate-800 dark:text-slate-200 mt-0.5">{targetTemp}</span>
              </div>
              <div className="bg-white/70 dark:bg-slate-900/70 backdrop-blur-sm border border-slate-200/35 dark:border-slate-800/35 p-3 rounded-apple flex flex-col">
                <span className="text-[9px] uppercase font-bold text-slate-400">Safety Index</span>
                <span className="font-extrabold text-slate-800 dark:text-slate-200 mt-0.5">{targetSafetyScore}/100</span>
              </div>
              <div className="bg-white/70 dark:bg-slate-900/70 backdrop-blur-sm border border-slate-200/35 dark:border-slate-800/35 p-3 rounded-apple flex flex-col">
                <span className="text-[9px] uppercase font-bold text-slate-400">Crowd Level</span>
                <span className="font-extrabold text-slate-800 dark:text-slate-200 mt-0.5">{targetCrowdLevel}</span>
              </div>
              <div className="bg-white/70 dark:bg-slate-900/70 backdrop-blur-sm border border-slate-200/35 dark:border-slate-800/35 p-3 rounded-apple flex flex-col">
                <span className="text-[9px] uppercase font-bold text-slate-400">Budget Range</span>
                <span className="font-extrabold text-slate-800 dark:text-slate-200 mt-0.5">{targetBudgetIndicator} ({details.budget_range})</span>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex gap-3 w-full md:w-auto self-stretch md:self-end md:pb-2">
            <button
              onClick={() => navigate('/planner', {
                state: {
                  destinationId: details.id,
                  destinationName: details.title,
                  state: details.location,
                  country: details.country,
                  aiScore: details.ai_score,
                  budgetCategory: details.budget_range
                }
              })}
              className="premium-button-primary bg-sky-500 hover:bg-sky-655 flex-grow md:flex-grow-0 py-3 px-8 text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.98]"
            >
              <Plus className="w-4 h-4" />
              <span>Plan This Trip</span>
            </button>
            
            <motion.button
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.02 }}
              onClick={toggleSave}
              className={`p-3 backdrop-blur-md rounded-apple shadow-premium border transition-all flex items-center justify-center gap-1.5 px-4 font-semibold text-xs ${
                isSaved 
                  ? 'bg-rose-500 text-white border-rose-500 hover:bg-rose-600 hover:text-white' 
                  : 'bg-white/95 dark:bg-slate-900/95 text-slate-700 dark:text-slate-200 hover:text-rose-500 dark:hover:text-rose-400 border-slate-200/30 dark:border-slate-800/30'
              }`}
              aria-label="Save destination"
            >
              <Heart className={`w-4 h-4 transition-colors duration-200 ${isSaved ? 'fill-current text-white' : ''}`} />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </motion.button>
            
            <button
              onClick={handleShare}
              className="p-3 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-apple text-slate-700 dark:text-slate-200 hover:text-sky-500 dark:hover:text-sky-400 shadow-premium border border-slate-200/30 dark:border-slate-800/30 transition-all flex items-center justify-center"
              aria-label="Share page"
            >
              <Share2 className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Share toast alerts */}
      <AnimatePresence>
        {showShareToast && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="fixed bottom-6 right-6 z-50 px-4 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-apple shadow-lg text-xs font-bold flex items-center gap-2"
          >
            <Check className="w-4 h-4 text-emerald-500" />
            <span>Link copied to clipboard!</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Wishlist toast alerts */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="fixed bottom-6 right-6 z-50 px-4 py-2.5 bg-slate-900/95 text-white rounded-apple shadow-lg text-xs font-bold flex items-center gap-2 border border-slate-700/20"
          >
            <Heart className={`w-4 h-4 ${toastMessage.includes("Added") ? 'fill-rose-500 text-rose-500' : 'text-slate-400'}`} />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Single Page Container */}
      <main className="max-w-4xl mx-auto px-6 py-12 flex flex-col gap-16 font-sans">
        
        {/* =========================================================
            2. AI Summary Card
            ========================================================= */}
        <section className="glass-panel dark:glass-panel-dark border border-slate-200/40 dark:border-slate-800/40 p-6 md:p-8 rounded-apple-lg shadow-premium flex flex-col md:flex-row gap-6 items-center bg-gradient-to-br from-sky-500/5 to-purple-500/5">
          <div className="p-4 bg-sky-500/10 rounded-apple-lg text-sky-500">
            <Sparkles className="w-8 h-8 animate-pulse" />
          </div>
          <div className="flex-grow text-center md:text-left">
            <span className="text-[10px] font-black text-sky-650 dark:text-sky-400 uppercase tracking-widest block mb-1">
              AI Travel Digest Summary
            </span>
            <p className="text-sm font-light text-slate-700 dark:text-slate-350 leading-relaxed">
              "{details.description} Perfect for {isGreece ? 'couples, luxury explorers, and photographers' : 'couples, solo backpackers, and culture lovers'} seeking {isGreece ? 'historic architecture, sunsets, and local wine guide guides' : 'tropical beaches, volcanic hiking, and spiritual relaxation'}."
            </p>
          </div>
        </section>

        {/* =========================================================
            3. Interactive Gallery (Pinterest style + Lightbox)
            ========================================================= */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <Compass className="w-5 h-5 text-sky-500" />
            <h3 className="text-xl font-extrabold text-slate-850 dark:text-white">Immersive Gallery</h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((img, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.02 }}
                onClick={() => setLightboxIndex(idx)}
                className={`relative overflow-hidden rounded-apple cursor-pointer group shadow-sm border border-slate-200/10 ${
                  idx === 0 ? 'col-span-2 h-64' : 'h-32'
                } ${idx === 3 ? 'md:col-span-2 md:h-44' : ''}`}
              >
                <img
                  src={img}
                  alt={`${details.title} scene ${idx}`}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80";
                  }}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                  <Maximize2 className="w-5 h-5" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Fullscreen Lightbox */}
          <AnimatePresence>
            {lightboxIndex !== null && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 backdrop-blur-md"
              >
                <button
                  onClick={() => setLightboxIndex(null)}
                  className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all"
                  aria-label="Close Lightbox"
                >
                  <X className="w-6 h-6" />
                </button>

                <button
                  onClick={() => setLightboxIndex((lightboxIndex - 1 + galleryImages.length) % galleryImages.length)}
                  className="absolute left-6 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all"
                  aria-label="Previous Image"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                <div className="max-w-4xl max-h-[80vh] overflow-hidden rounded-apple-lg border border-white/10 shadow-2xl">
                  <img
                    src={galleryImages[lightboxIndex]}
                    alt="Scenic view lightbox"
                    className="w-full h-full object-contain"
                  />
                </div>

                <button
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % galleryImages.length)}
                  className="absolute right-6 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all"
                  aria-label="Next Image"
                >
                  <ChevronRightIcon className="w-6 h-6" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* =========================================================
            3.5. Top Hotels Section
            ========================================================= */}
        <section className="border-t border-slate-200/30 dark:border-slate-800/30 pt-12">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-sky-500" />
              <h3 className="text-xl font-extrabold text-slate-850 dark:text-white">Top Rated Hotels</h3>
            </div>
            <span className="text-[10px] uppercase font-black text-slate-400">Curated Accommodation Tiers</span>
          </div>

          {details.hotels && details.hotels.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {details.hotels.map((hotel) => (
                <div
                  key={hotel.id}
                  className="glass-panel dark:glass-panel-dark border border-slate-200/40 dark:border-slate-800/40 rounded-apple-lg overflow-hidden flex flex-col justify-between shadow-sm card-hover-effect relative"
                >
                  <div className="h-40 relative">
                    <img src={hotel.image_url} alt={hotel.name} className="w-full h-full object-cover" />
                    <div className="absolute top-3 right-3 px-2 py-1 bg-white/95 dark:bg-slate-900/90 backdrop-blur-md rounded text-[9px] font-black uppercase text-sky-600 dark:text-sky-400">
                      {hotel.category}
                    </div>
                  </div>

                  <div className="p-5 flex-grow flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="font-extrabold text-sm text-slate-850 dark:text-white line-clamp-1">{hotel.name}</h4>
                        <span className="px-2 py-0.5 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-450 rounded text-[9px] font-bold flex items-center gap-0.5 flex-shrink-0">
                          <Star className="w-2.5 h-2.5 fill-current text-amber-500" />
                          <span>{hotel.rating}</span>
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-light block mt-1 line-clamp-1">📍 {hotel.address}</span>
                      <p className="text-slate-550 dark:text-slate-400 text-[11px] leading-relaxed mt-2 line-clamp-2 font-light">
                        {hotel.description}
                      </p>
                    </div>

                    <div className="h-px bg-slate-100 dark:bg-slate-900/50"></div>

                    <div className="flex flex-col gap-2">
                      <div className="flex flex-wrap gap-1">
                        {hotel.amenities.split(',').slice(0, 3).map((amenity, idx) => (
                          <span key={idx} className="px-2 py-0.5 bg-slate-50 dark:bg-slate-900/50 text-slate-500 text-[8px] font-extrabold uppercase rounded">
                            {amenity.trim()}
                          </span>
                        ))}
                        {hotel.amenities.split(',').length > 3 && (
                          <span className="px-2 py-0.5 text-slate-400 text-[8px] font-extrabold">
                            +{hotel.amenities.split(',').length - 3} more
                          </span>
                        )}
                      </div>
                      <div className="flex justify-between items-center text-xs mt-1">
                        <span className="text-slate-400">Price / Night:</span>
                        <strong className="text-slate-900 dark:text-sky-400 font-black text-sm">
                          ₹{hotel.price_per_night.toLocaleString()}
                        </strong>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-450 italic">No luxury or budget hotels loaded for this region.</p>
          )}
        </section>

        {/* =========================================================
            4. Attractions Section
            ========================================================= */}
        <section className="border-t border-slate-200/30 dark:border-slate-800/30 pt-12">
          <div className="flex items-center gap-2 mb-6">
            <MapPin className="w-5 h-5 text-sky-500" />
            <h3 className="text-xl font-extrabold text-slate-850 dark:text-white">Must-Visit Attractions</h3>
          </div>

          {details.attractions && details.attractions.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {details.attractions.map((attr) => (
                <div
                  key={attr.id}
                  className="glass-panel dark:glass-panel-dark border border-slate-200/40 dark:border-slate-800/40 rounded-apple-lg overflow-hidden flex flex-col sm:flex-row shadow-sm hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="sm:w-1/3 relative h-36 sm:h-auto">
                    <img src={attr.image_url} alt={attr.name} className="w-full h-full object-cover" />
                  </div>
                  
                  <div className="p-5 sm:w-2/3 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="font-extrabold text-sm text-slate-850 dark:text-white">{attr.name}</h4>
                        <span className="px-2 py-0.5 bg-sky-50 dark:bg-sky-950/40 text-sky-655 dark:text-sky-400 rounded-apple text-[9px] font-bold flex-shrink-0 flex items-center gap-0.5">
                          <Star className="w-2.5 h-2.5 fill-current text-amber-500" />
                          <span>{attr.rating}</span>
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-light block mt-1">Open: {attr.timings}</span>
                      <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed mt-2 line-clamp-2 font-light">
                        {attr.description || "A highly recommended local sight to explore."}
                      </p>
                    </div>

                    <div className="h-px bg-slate-100 dark:bg-slate-900/50"></div>

                    <div className="grid grid-cols-3 gap-1 text-[10px] text-slate-450">
                      <div>Fee: <strong className="font-semibold text-slate-700 dark:text-slate-350">{attr.entry_fee}</strong></div>
                      <div>Time: <strong className="font-semibold text-slate-700 dark:text-slate-350">{attr.duration}</strong></div>
                      <div>Category: <strong className="font-semibold text-slate-700 dark:text-slate-350">{attr.category || "Sight"}</strong></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-450 italic">No attractions loaded.</p>
          )}
        </section>

        {/* =========================================================
            4.5. Suggested Itinerary Section
            ========================================================= */}
        {suggestedItinerary && suggestedItinerary.length > 0 && (
          <section className="border-t border-slate-200/30 dark:border-slate-800/30 pt-12">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <Compass className="w-5 h-5 text-sky-500" />
                <h3 className="text-xl font-extrabold text-slate-850 dark:text-white">Suggested Itinerary Preview</h3>
              </div>
              <div className="flex gap-1.5 bg-slate-100 dark:bg-slate-900 p-1 rounded-full border border-slate-200/30">
                {[1, 2, 3].map((dNum) => (
                  <button
                    key={dNum}
                    onClick={() => setItineraryActiveDay(dNum)}
                    className={`px-4 py-1.5 rounded-full text-[10px] font-extrabold uppercase transition-all duration-300 ${
                      itineraryActiveDay === dNum
                        ? 'bg-white dark:bg-slate-800 text-sky-500 shadow-sm'
                        : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    Day {dNum}
                  </button>
                ))}
              </div>
            </div>

            <div className="glass-panel dark:glass-panel-dark border border-slate-200/40 dark:border-slate-800/40 p-6 rounded-apple-lg shadow-sm flex flex-col gap-6">
              <div className="relative pl-6 border-l border-slate-200 dark:border-slate-800 flex flex-col gap-8">
                {suggestedItinerary
                  .filter((item) => item.day_number === itineraryActiveDay)
                  .map((item, idx) => {
                    const colors: Record<string, string> = {
                      "Morning": "text-amber-500 bg-amber-500/10 border-amber-500/20",
                      "Afternoon": "text-sky-500 bg-sky-500/10 border-sky-500/20",
                      "Evening": "text-indigo-500 bg-indigo-500/10 border-indigo-500/20",
                      "Night": "text-rose-500 bg-rose-500/10 border-rose-500/20"
                    };
                    const colorClass = colors[item.time_slot] || "text-slate-500 bg-slate-500/10";
                    return (
                      <div key={idx} className="relative group">
                        {/* Timeline point indicator dot */}
                        <div className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-white dark:bg-slate-950 border-2 border-sky-500 flex items-center justify-center group-hover:scale-125 transition-transform">
                          <div className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                        </div>

                        <div className="flex flex-col justify-between gap-1.5">
                          <div className="flex items-center gap-2.5">
                            <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase border ${colorClass}`}>
                              {item.time_slot}
                            </span>
                            <strong className="text-sm font-extrabold text-slate-850 dark:text-white group-hover:text-sky-500 transition-colors">
                              {item.activity}
                            </strong>
                          </div>
                          <span className="text-[10px] text-slate-400 font-light block">
                            📍 {item.location || 'Local Area'} • ⏱️ {item.duration || 'Flexible'}
                          </span>
                          <p className="text-slate-550 dark:text-slate-400 text-[11px] leading-relaxed font-light">
                            {item.notes}
                          </p>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          </section>
        )}

        {/* =========================================================
            5. Local Food Guide
            ========================================================= */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <Utensils className="w-5 h-5 text-sky-500" />
            <h3 className="text-xl font-extrabold text-slate-850 dark:text-white">Local Culinary Guide</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Must try card */}
            <div className="md:col-span-7 glass-panel dark:glass-panel-dark border border-slate-200/40 dark:border-slate-800/40 p-6 rounded-apple-lg flex flex-col gap-4">
              <span className="text-[10px] font-black text-sky-650 dark:text-sky-400 uppercase tracking-widest">
                Culinary Specialty
              </span>
              
              {details.food_guides && details.food_guides.map((item) => (
                <div key={item.id} className="flex gap-4 items-start">
                  <div className="w-16 h-16 rounded-apple overflow-hidden shrink-0">
                    <img src={item.image_url} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-extrabold text-sm text-slate-850 dark:text-white">{item.name}</h4>
                      <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-650 dark:text-emerald-450 rounded-apple text-[8px] font-bold uppercase tracking-wider">
                        {item.is_veg}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-light mt-1.5">
                      {item.must_try}
                    </p>
                  </div>
                </div>
              ))}

              <div className="h-px bg-slate-100 dark:bg-slate-900/50 my-1"></div>
              
              <div>
                <span className="block text-[9px] uppercase font-bold text-slate-400 mb-1">Veg Option availability</span>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-light">
                  {isGreece ? 'Wide range of Greek salads, Tzatziki, and vegetarian pies available at tavernas.' : 'Vegetarian local food alternatives (tempeh, tofu) are widely prepared at local Warungs.'}
                </p>
              </div>
            </div>

            {/* Dining Options list */}
            <div className="md:col-span-5 flex flex-col gap-4">
              <div className="glass-panel dark:glass-panel-dark border border-slate-200/40 dark:border-slate-800/40 p-5 rounded-apple-lg shadow-sm flex flex-col gap-3">
                <span className="text-[10px] font-black text-slate-450 dark:text-slate-400 uppercase tracking-widest">
                  Recommended Spots
                </span>
                
                <div className="flex flex-col gap-3.5 text-xs">
                  <div>
                    <strong className="text-slate-800 dark:text-slate-200 block font-semibold">Street Food Spot</strong>
                    <span className="text-[11px] text-slate-400 font-light mt-0.5 block">
                      {isGreece ? 'Lucky Souvlaki Gyros, Fira center' : 'Warung Sika local dishes, Ubud'}
                    </span>
                  </div>
                  <div>
                    <strong className="text-slate-800 dark:text-slate-200 block font-semibold">Fine Dining Venue</strong>
                    <span className="text-[11px] text-slate-400 font-light mt-0.5 block">
                      {isGreece ? 'Ambrosia Greek Restaurant, Oia' : 'Locavore gourmet dining, Denpasar'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            6. Culture Guide
            ========================================================= */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <BookOpen className="w-5 h-5 text-sky-500" />
            <h3 className="text-xl font-extrabold text-slate-850 dark:text-white">Cultural Guide & Values</h3>
          </div>

          {details.culture_rules && details.culture_rules.length > 0 ? (
            <div className="glass-panel dark:glass-panel-dark border border-slate-200/40 dark:border-slate-800/40 p-6 md:p-8 rounded-apple-lg shadow-premium grid grid-cols-1 md:grid-cols-2 gap-6">
              {details.culture_rules.map((rule) => (
                <React.Fragment key={rule.id}>
                  <div className="flex flex-col gap-3.5 text-xs">
                    <div>
                      <span className="text-[9px] uppercase font-bold text-slate-400 block mb-1">Local Dialect</span>
                      <strong className="text-slate-800 dark:text-slate-200 font-semibold">{rule.language}</strong>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase font-bold text-slate-400 block mb-1">Official Currency</span>
                      <strong className="text-slate-800 dark:text-slate-200 font-semibold">{rule.currency}</strong>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase font-bold text-slate-400 block mb-1">Traditional Offerings</span>
                      <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-light mt-0.5">{rule.traditions}</p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3.5 text-xs border-t md:border-t-0 md:border-l border-slate-100 dark:border-slate-900/50 pt-4 md:pt-0 md:pl-6">
                    <div>
                      <span className="text-[9px] uppercase font-bold text-slate-400 block mb-1">Holy Etiquette Rules</span>
                      <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-light mt-0.5">{rule.etiquette}</p>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase font-bold text-slate-400 block mb-1">Holy dress code requirements</span>
                      <p className="text-slate-550 dark:text-slate-400 font-semibold mt-0.5">{rule.dress_code}</p>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase font-bold text-slate-400 block mb-1">Annual Festivals</span>
                      <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-light mt-0.5">{rule.festivals}</p>
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-450 italic">Culture rules not found.</p>
          )}
        </section>

        {/* =========================================================
            7. Hidden Gems ⭐
            ========================================================= */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="w-5 h-5 text-sky-500" />
            <h3 className="text-xl font-extrabold text-slate-850 dark:text-white">Hidden Gems & Secret Viewpoints ⭐</h3>
          </div>

          {details.hidden_gems && details.hidden_gems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {details.hidden_gems.map((gem) => (
                <div
                  key={gem.id}
                  className="glass-panel dark:glass-panel-dark border border-slate-200/40 dark:border-slate-800/40 rounded-apple-lg overflow-hidden shadow-sm hover:shadow-premium card-hover-effect flex flex-col"
                >
                  <div className="h-44 relative">
                    <img src={gem.image_url} alt={gem.title} className="w-full h-full object-cover" />
                    <div className="absolute top-4 left-4 px-2.5 py-0.5 bg-purple-650 dark:bg-purple-900/90 text-white text-[8px] font-black uppercase rounded-apple tracking-wider shadow-sm">
                      {gem.category}
                    </div>
                  </div>
                  
                  <div className="p-5 flex flex-col gap-2">
                    <h4 className="font-extrabold text-sm text-slate-850 dark:text-white flex items-center gap-1.5">
                      <span>{gem.title}</span>
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-light">
                      {gem.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-450 italic">Secret spots list is empty.</p>
          )}
        </section>

        {/* =========================================================
            8. Budget Calculator
            ========================================================= */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-5 h-5 text-sky-500" />
            <h3 className="text-xl font-extrabold text-slate-850 dark:text-white">Estimated Budget Calculator</h3>
          </div>

          <div className="glass-panel dark:glass-panel-dark border border-slate-200/40 dark:border-slate-800/40 p-6 md:p-8 rounded-apple-lg shadow-premium flex flex-col gap-6">
            {/* Toggles */}
            <div className="flex justify-center bg-slate-100 dark:bg-slate-900 p-1.5 rounded-full border border-slate-200/50 dark:border-slate-800/50 max-w-sm mx-auto w-full">
              {(['budget', 'standard', 'luxury'] as const).map((tier) => (
                <button
                  key={tier}
                  onClick={() => setActiveBudgetTier(tier)}
                  className={`flex-grow py-2 rounded-full text-xs font-bold capitalize transition-all ${
                    activeBudgetTier === tier
                      ? 'bg-sky-500 text-white shadow-sm'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>

            {/* Calculations table */}
            {budgetEst && budgetEst[activeBudgetTier] ? (
              <div className="flex flex-col gap-4 text-xs">
                {[
                  { label: 'Accommodation', key: 'accommodation' as const },
                  { label: 'Food & Dining', key: 'food' as const },
                  { label: 'Local Transport', key: 'transport' as const },
                  { label: 'Activities & Sightseeing', key: 'activities' as const },
                  { label: 'Shopping', key: 'shopping' as const },
                  { label: 'Emergency Fund (10%)', val: isGreece ? '€15/day' : '₹500/day' }
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center py-2.5 border-b border-slate-150 dark:border-slate-900/50 last:border-0 font-light">
                    <span className="text-slate-500 dark:text-slate-450">{item.label}</span>
                    <strong className="text-slate-800 dark:text-slate-250 font-semibold">
                      {'val' in item ? item.val : budgetEst[activeBudgetTier][item.key]}
                    </strong>
                  </div>
                ))}

                <div className="h-px bg-slate-200 dark:bg-slate-800 my-2"></div>

                <div className="flex justify-between items-center py-1">
                  <span className="text-sm font-extrabold text-slate-850 dark:text-white">Estimated Daily Total</span>
                  <span className="text-lg font-black text-sky-500">
                    {budgetEst[activeBudgetTier].total}
                  </span>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-450 italic text-center">Budget metrics missing.</p>
            )}
          </div>
        </section>

        {/* =========================================================
            9. Safety Center
            ========================================================= */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <ShieldAlert className="w-5 h-5 text-sky-500" />
            <h3 className="text-xl font-extrabold text-slate-850 dark:text-white">Traveler Safety Center</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Safety Score Meter */}
            <div className="md:col-span-5 glass-panel dark:glass-panel-dark border border-slate-200/40 dark:border-slate-800/40 p-6 rounded-apple-lg flex flex-col justify-between gap-4">
              <div>
                <span className="text-[10px] font-black text-slate-450 dark:text-slate-400 uppercase tracking-widest block mb-2">
                  Safety score
                </span>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-4xl font-black text-emerald-500">{targetSafetyScore}</span>
                  <span className="text-xs text-slate-400 font-light">/ 100</span>
                </div>
                <span className="text-[11px] text-emerald-600 dark:text-emerald-450 font-bold block mt-1.5">
                  Highly Safe destination
                </span>
              </div>

              <div className="h-px bg-slate-100 dark:bg-slate-900/50"></div>

              <div className="flex flex-col gap-2 text-xs">
                <span className="text-[9px] uppercase font-bold text-slate-400">Emergency Helplines</span>
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                  <Phone className="w-4 h-4 text-sky-500 shrink-0" />
                  <strong className="font-semibold">{safetyAdvice.numbers}</strong>
                </div>
              </div>
            </div>

            {/* Advice panel */}
            <div className="md:col-span-7 glass-panel dark:glass-panel-dark border border-slate-200/40 dark:border-slate-800/40 p-6 rounded-apple-lg flex flex-col gap-4">
              <span className="text-[10px] font-black text-slate-450 dark:text-slate-555 uppercase tracking-widest">
                Local Safety Advice
              </span>

              <div className="flex flex-col gap-3.5 text-xs font-light leading-relaxed text-slate-600 dark:text-slate-400">
                <div className="flex gap-2.5 items-start">
                  <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-800 dark:text-slate-200 block font-semibold">Scam Warning</strong>
                    <span className="text-[11px] text-slate-450 dark:text-slate-400 mt-0.5 block">{safetyAdvice.scam}</span>
                  </div>
                </div>

                <div className="flex gap-2.5 items-start">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-800 dark:text-slate-200 block font-semibold">Solo Travelers</strong>
                    <span className="text-[11px] text-slate-450 dark:text-slate-400 mt-0.5 block">{safetyAdvice.solo}</span>
                  </div>
                </div>

                <div className="flex gap-2.5 items-start">
                  <Eye className="w-4 h-4 text-purple-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-800 dark:text-slate-200 block font-semibold">Night Safety & commuting</strong>
                    <span className="text-[11px] text-slate-450 dark:text-slate-400 mt-0.5 block">{safetyAdvice.women}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            10. Nearby Places Check
            ========================================================= */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <Navigation className="w-5 h-5 text-sky-500" />
            <h3 className="text-xl font-extrabold text-slate-850 dark:text-white">Convenience & Nearby Places</h3>
          </div>

          <div className="glass-panel dark:glass-panel-dark border border-slate-200/40 dark:border-slate-800/40 p-5 rounded-apple-lg shadow-sm">
            <span className="text-[10px] font-black text-slate-450 dark:text-slate-400 uppercase tracking-widest block mb-4 ml-1">
              Transit & Essential Checkpoints
            </span>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-xs font-light">
              {nearbyPlaces.map((place, i) => (
                <div key={i} className="flex flex-col gap-1 p-3 bg-white/40 dark:bg-slate-900/40 rounded-apple border border-slate-200/10 hover:border-slate-200/30 transition-all">
                  <span className="text-[8px] uppercase tracking-wider font-semibold text-sky-500">{place.cat}</span>
                  <span className="font-extrabold text-slate-850 dark:text-slate-250 truncate">{place.name}</span>
                  <span className="text-[10px] text-slate-400 mt-0.5">{place.dist} away</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            11. AI Reviews Summary
            ========================================================= */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="w-5 h-5 text-sky-500" />
            <h3 className="text-xl font-extrabold text-slate-850 dark:text-white">AI Traveler Review Summary</h3>
          </div>

          {reviews ? (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Positive pros list */}
              <div className="md:col-span-6 glass-panel dark:glass-panel-dark border border-slate-200/40 dark:border-slate-800/40 p-6 rounded-apple-lg shadow-sm flex flex-col gap-4">
                <span className="text-[10px] font-black text-emerald-600 dark:text-emerald-450 uppercase tracking-widest flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span>Traveler Pros</span>
                </span>
                <ul className="flex flex-col gap-3 text-xs text-slate-600 dark:text-slate-400 font-light leading-relaxed pl-1">
                  {reviews.pros.map((pro, i) => (
                    <li key={i} className="flex gap-2.5 items-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-1.5"></span>
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Cons and sentiment list */}
              <div className="md:col-span-6 glass-panel dark:glass-panel-dark border border-slate-200/40 dark:border-slate-800/40 p-6 rounded-apple-lg shadow-sm flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-4">
                  <span className="text-[10px] font-black text-rose-600 dark:text-rose-455 uppercase tracking-widest flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-rose-500" />
                    <span>Traveler Cons</span>
                  </span>
                  <ul className="flex flex-col gap-3 text-xs text-slate-650 dark:text-slate-400 font-light leading-relaxed pl-1">
                    {reviews.cons.map((con, i) => (
                      <li key={i} className="flex gap-2.5 items-start">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0 mt-1.5"></span>
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="h-px bg-slate-100 dark:bg-slate-900/50 my-2"></div>
                
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-light">Feedback Rating</span>
                  <span className="font-extrabold text-emerald-600 dark:text-emerald-450 uppercase">{reviews.sentiment}</span>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-xs text-slate-450 italic">Reviews summary missing.</p>
          )}
        </section>

        {/* =========================================================
            12. Related Destinations
            ========================================================= */}
        {related.length > 0 && (
          <section className="border-t border-slate-200/30 dark:border-slate-800/30 pt-12 mb-8">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <Compass className="w-5 h-5 text-sky-500 animate-spin-slow" />
                <h3 className="text-xl font-extrabold text-slate-850 dark:text-white">Nearby Destinations & Excursions</h3>
              </div>
            </div>

            {/* Carousel display */}
            <div className="flex gap-6 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory">
              {related.map((item) => (
                <div
                  key={item.id}
                  onClick={() => navigate(`/destinations/${item.id}`)}
                  className="w-72 shrink-0 snap-start glass-panel dark:glass-panel-dark rounded-apple border border-slate-200/40 dark:border-slate-800/40 shadow-sm hover:shadow-premium card-hover-effect cursor-pointer flex flex-col gap-3.5 overflow-hidden"
                >
                  <div className="h-36 relative">
                    <img src={item.image_url} alt={item.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute bottom-3 left-3 flex gap-1.5">
                      <span className="px-2 py-0.5 bg-emerald-500 text-white rounded text-[8px] font-black uppercase">
                        {item.rating} Rating
                      </span>
                    </div>
                  </div>
                  
                  <div className="px-4.5 pb-4 flex flex-col gap-1">
                    <span className="text-[9px] uppercase tracking-wider text-slate-400">{item.country}</span>
                    <strong className="text-sm font-extrabold text-slate-850 dark:text-white block truncate">{item.title}</strong>
                    <span className="text-[11px] text-slate-450 block truncate font-light mt-0.5">{item.description}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

      </main>
    </div>
  );
};

export default DestinationDetails;
