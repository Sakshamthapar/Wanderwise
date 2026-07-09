import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Search,
  MapPin,
  X,
  Star,
  Calendar,
  Compass,
  Heart,
  SlidersHorizontal,
  ArrowRight,
  Plus,
  CloudSun
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { destinationService, DestinationBrief } from '../services/destinationService';

const BUDGET_TIERS = [
  { value: 'budget', label: 'Budget (Under $50/day)' },
  { value: 'standard', label: 'Standard ($50-$150/day)' },
  { value: 'luxury', label: 'Luxury ($150+/day)' }
];

const TRAVEL_TYPES = [
  { value: 'Solo', label: 'Solo Traveler' },
  { value: 'Couple', label: 'Couple Honeymoon' },
  { value: 'Family', label: 'Family Vacation' },
  { value: 'Friends', label: 'Friends Getaway' },
  { value: 'Business', label: 'Business Travel' }
];

const CATEGORIES = [
  { value: 'Beaches', label: '🏖️ Beaches' },
  { value: 'Mountains', label: '⛰️ Mountains' },
  { value: 'Cities', label: '🏙️ Cities' },
  { value: 'Adventure', label: '🧗 Adventure' },
  { value: 'Historical', label: '🏛️ Historical' },
  { value: 'Nature', label: '🌲 Nature' },
  { value: 'Wildlife', label: '🦁 Wildlife' },
  { value: 'Spiritual', label: '🕌 Spiritual' }
];

const SORT_OPTIONS = [
  { value: 'AI Recommended', label: 'AI Recommended' },
  { value: 'Highest Rated', label: 'Highest Rated' },
  { value: 'Lowest Budget', label: 'Lowest Budget' },
  { value: 'Trending', label: 'Trending Sights' },
  { value: 'Most Visited', label: 'Most Visited' }
];

// Helper to convert DB budget range to local currency estimated cost
const getEstimatedDailyCost = (budgetRange: string): string => {
  if (budgetRange.includes('$49')) return '₹4,000 / day';
  if (budgetRange.includes('$79')) return '₹6,500 / day';
  if (budgetRange.includes('$89')) return '₹7,500 / day';
  return '₹5,000 / day';
};

export const Destinations: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [debouncedQuery, setDebouncedQuery] = useState(initialQuery);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isFocused, setIsFocused] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    const saved = localStorage.getItem('ww_recent_searches');
    return saved ? JSON.parse(saved) : ['Bali', 'Santorini', 'Kyoto'];
  });
  
  const [destinations, setDestinations] = useState<DestinationBrief[]>([]);
  const [wishlist, setWishlist] = useState<number[]>(() => {
    const saved = localStorage.getItem('ww_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  // Filters State
  const [selectedBudget, setSelectedBudget] = useState<string>('');
  const [selectedStyle, setSelectedStyle] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('AI Recommended');
  const [isLoading, setIsLoading] = useState(false);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const cardsPerPage = 4;

  const navigate = useNavigate();

  // Search Debouncing
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Fetch search suggestions as the user types
  useEffect(() => {
    const fetchSuggestions = async () => {
      if (debouncedQuery.trim().length < 2) {
        setSuggestions([]);
        return;
      }
      try {
        const list = await destinationService.searchAutocomplete(debouncedQuery);
        setSuggestions(list);
      } catch (err) {
        console.error('Failed to load autocomplete items:', err);
      }
    };
    fetchSuggestions();
  }, [debouncedQuery]);

  // Load destinations based on search query, filter criteria and sorting rules
  const loadDestinations = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await destinationService.exploreDestinations(
        selectedBudget || undefined,
        selectedStyle || undefined,
        selectedCategory || undefined,
        sortBy
      );

      // Filter locally if debouncedQuery is active
      const filtered = debouncedQuery
        ? data.filter(item =>
            item.title.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
            item.country.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
            item.location.toLowerCase().includes(debouncedQuery.toLowerCase())
          )
        : data;

      setDestinations(filtered);
      setCurrentPage(1); // Reset page on filter update
    } catch (err) {
      console.error('Failed to load destination grid:', err);
    } finally {
      setIsLoading(false);
    }
  }, [selectedBudget, selectedStyle, selectedCategory, sortBy, debouncedQuery]);

  useEffect(() => {
    loadDestinations();
  }, [loadDestinations]);

  const handleSearchSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (searchQuery.trim()) {
      // Add to recent searches
      setRecentSearches(prev => {
        const updated = [searchQuery, ...prev.filter(t => t !== searchQuery)].slice(0, 5);
        localStorage.setItem('ww_recent_searches', JSON.stringify(updated));
        return updated;
      });
      setSearchParams({ q: searchQuery });
    }
    setIsFocused(false);
  };

  const handleSuggestionClick = (term: string) => {
    setSearchQuery(term);
    setSearchParams({ q: term });
    setIsFocused(false);
  };

  const toggleWishlist = (id: number) => {
    setWishlist(prev => {
      const updated = prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id];
      localStorage.setItem('ww_wishlist', JSON.stringify(updated));
      return updated;
    });
  };

  // Pagination helper
  const paginatedDestinations = useMemo(() => {
    const startIndex = (currentPage - 1) * cardsPerPage;
    return destinations.slice(startIndex, startIndex + cardsPerPage);
  }, [destinations, currentPage]);

  const totalPages = Math.ceil(destinations.length / cardsPerPage);

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 min-h-screen">
      
      {/* Immersive Header */}
      <header className="text-center mb-16 flex flex-col items-center gap-3">
        <span className="px-3 py-1 bg-sky-500/10 text-sky-600 dark:text-sky-400 text-[10px] font-black uppercase rounded-apple tracking-widest block">
          AI-Powered Discoveries
        </span>
        <h1 className="text-4xl md:text-5xl font-black text-slate-850 dark:text-white leading-none">
          Find Your Next Adventure
        </h1>
        <p className="text-sm text-slate-450 dark:text-slate-400 font-light max-w-lg mt-1">
          Explore immersive destination guides compiled by our travel AI and customized to your personality.
        </p>
      </header>

      {/* 2 Column Layout: Left Search/Grid, Right Filters Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Main Explorer Column */}
        <div className="lg:col-span-9 flex flex-col gap-8">
          
          {/* Autocomplete Input Search Block */}
          <div className="relative">
            <form onSubmit={handleSearchSubmit} className="relative glass-panel dark:glass-panel-dark rounded-apple-lg p-2.5 flex items-center shadow-premium transition-all duration-300 focus-within:ring-2 focus-within:ring-sky-500/20">
              <Search className="w-5 h-5 text-slate-405 ml-3" />
              <input
                id="explorer-autocomplete-input"
                type="text"
                placeholder="Search by city, country or attractions... (e.g. Bali, Kyoto, Temple)"
                value={searchQuery}
                onFocus={() => setIsFocused(true)}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent border-0 outline-none text-slate-800 dark:text-slate-100 placeholder:text-slate-400 px-3 py-3 text-sm font-sans"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSuggestions([]);
                    setSearchParams({});
                  }}
                  className="p-1.5 text-slate-400 hover:text-slate-650 rounded-full"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="submit"
                className="premium-button-primary bg-sky-500 hover:bg-sky-600 rounded-apple px-6 py-2.5 ml-2 text-xs font-bold flex items-center gap-1.5"
              >
                <span>Search</span>
              </button>
            </form>

            {/* Auto Suggestions dropdown */}
            <AnimatePresence>
              {isFocused && (suggestions.length > 0 || recentSearches.length > 0) && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute left-0 right-0 mt-2.5 z-30 glass-panel dark:glass-panel-dark border border-slate-200/50 dark:border-slate-800/60 rounded-apple-lg shadow-premium p-4 flex flex-col gap-4"
                >
                  {suggestions.length > 0 && (
                    <div>
                      <span className="block text-[9px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-2 ml-1">
                        Matching Sights
                      </span>
                      <div className="flex flex-col gap-1">
                        {suggestions.map((item, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleSuggestionClick(item)}
                            className="flex items-center gap-3 px-3 py-2.5 rounded-apple text-left hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors text-xs font-semibold text-slate-700 dark:text-slate-350"
                          >
                            <MapPin className="w-4 h-4 text-sky-500" />
                            <span>{item}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {recentSearches.length > 0 && (
                    <div>
                      <span className="block text-[9px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-2 ml-1">
                        Recent Searches
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {recentSearches.map((term, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => handleSuggestionClick(term)}
                            className="px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-800 text-slate-650 dark:text-slate-350 hover:border-sky-500 dark:hover:border-sky-500 hover:text-sky-500 dark:hover:text-sky-450 transition-all font-semibold text-[10px] flex items-center gap-1.5"
                          >
                            <span>{term}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Popular Destination chips */}
          <div className="flex flex-wrap items-center gap-3 text-[11px] px-1">
            <span className="font-bold text-slate-400 dark:text-slate-400 uppercase tracking-wider">Popular:</span>
            {['Bali', 'Santorini', 'Kyoto', 'Greece'].map((term) => (
              <button
                key={term}
                onClick={() => handleSuggestionClick(term)}
                className="px-3.5 py-1 text-slate-600 dark:text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 font-semibold transition-colors"
              >
                {term}
              </button>
            ))}
          </div>

          {/* Results Grid List */}
          <div>
            <div className="flex justify-between items-center mb-6 px-1">
              <h3 className="font-extrabold text-lg text-slate-800 dark:text-slate-200">
                Top Sights for You
              </h3>
              <span className="text-xs text-slate-400 font-light">
                {destinations.length} destinations found
              </span>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="h-96 rounded-apple-lg bg-slate-200/60 dark:bg-slate-900/60 animate-pulse border border-slate-200/20 dark:border-slate-800/20"></div>
                ))}
              </div>
            ) : destinations.length === 0 ? (
              // Empty State handling
              <div className="glass-panel dark:glass-panel-dark rounded-apple-lg border border-slate-200/40 dark:border-slate-800/40 p-12 text-center flex flex-col items-center gap-4 py-16">
                <Compass className="w-12 h-12 text-slate-300 dark:text-slate-700 animate-float" />
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-white text-base">No Sights Match Your Query</h4>
                  <p className="text-xs text-slate-400 dark:text-slate-400 mt-1 max-w-sm font-light">
                    We couldn't find any destinations matching your criteria. Try resetting the filters or modifying your search string.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSuggestions([]);
                    setSearchParams({});
                    setSelectedBudget('');
                    setSelectedStyle('');
                    setSelectedCategory('');
                    setSortBy('AI Recommended');
                  }}
                  className="premium-button-primary bg-sky-500 hover:bg-sky-600 px-6 py-2 text-xs font-bold mt-2"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {paginatedDestinations.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    whileHover={{ y: -6 }}
                    className="group glass-panel dark:glass-panel-dark rounded-apple-lg overflow-hidden border border-slate-200/40 dark:border-slate-800/40 shadow-sm hover:shadow-premium transition-all duration-350 flex flex-col"
                  >
                    {/* Header Image with overlays */}
                    <div className="relative h-52 overflow-hidden cursor-pointer" onClick={() => navigate(`/destinations/${item.id}`)}>
                      <img
                        src={item.image_url}
                        alt={item.title}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.src = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80";
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent"></div>
                      
                      {/* Location Tag */}
                      <div className="absolute top-4 left-4 px-3 py-1 bg-white/95 dark:bg-slate-950/90 backdrop-blur-md rounded-full flex items-center gap-1.5 text-[9px] font-black text-slate-800 dark:text-slate-200 shadow-sm border border-white/5 uppercase tracking-wider">
                        <MapPin className="w-3 h-3 text-sky-500" />
                        <span>{item.location}</span>
                      </div>

                      {/* Wishlist Heart Trigger */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleWishlist(item.id);
                        }}
                        className="absolute top-4 right-4 p-2 bg-white/95 dark:bg-slate-950/90 backdrop-blur-md rounded-full hover:scale-105 transition-all text-slate-500 hover:text-rose-500 shadow-sm"
                        aria-label="Add to wishlist"
                      >
                        <Heart className={`w-4 h-4 transition-colors ${wishlist.includes(item.id) ? 'fill-rose-500 text-rose-500' : 'text-slate-500'}`} />
                      </button>

                      {/* Score badge bottom left */}
                      <div className="absolute bottom-4 left-4 flex gap-2">
                        <span className="px-2 py-0.5 bg-emerald-500/90 text-white text-[8px] font-black uppercase rounded-apple tracking-wider">
                          {item.ai_score} AI Score
                        </span>
                        <span className="px-2 py-0.5 bg-sky-500/90 text-white text-[8px] font-black uppercase rounded-apple tracking-wider flex items-center gap-0.5">
                          <CloudSun className="w-2.5 h-2.5" />
                          <span>{item.weather_temp}</span>
                        </span>
                      </div>
                    </div>

                    {/* Details content */}
                    <div className="p-6 flex-grow flex flex-col justify-between gap-5">
                      <div>
                        <div className="flex justify-between items-start mb-2.5">
                          <div>
                            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-400 uppercase block mb-0.5">{item.country}</span>
                            <h4 className="font-extrabold text-base text-slate-850 dark:text-white group-hover:text-sky-500 transition-colors">
                              {item.title}
                            </h4>
                          </div>
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 text-[10px] font-black flex-shrink-0">
                            <Star className="w-3 h-3 fill-current text-amber-500" />
                            <span>{item.rating}</span>
                          </span>
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed line-clamp-3 font-light">
                          {item.description}
                        </p>
                      </div>

                      <div className="h-px bg-slate-100 dark:bg-slate-900/50"></div>

                      <div className="flex justify-between items-center text-[10px] text-slate-450">
                        <div className="flex items-center gap-1 font-light">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>Season: <strong>{item.best_season}</strong></span>
                        </div>
                        <div className="text-right">
                          <span className="block text-[8px] uppercase tracking-wider text-slate-400">Est. Daily Budget</span>
                          <span className="font-black text-slate-800 dark:text-sky-400 text-xs">
                            {getEstimatedDailyCost(item.budget_range)}
                          </span>
                        </div>
                      </div>

                      {/* Card Action Buttons */}
                      <div className="grid grid-cols-2 gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => navigate(`/destinations/${item.id}`)}
                          className="py-2.5 rounded-apple border border-slate-200 dark:border-slate-850 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 text-xs font-bold transition-all flex items-center justify-center gap-1"
                        >
                          <span>Quick View</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate('/planner', {
                            state: {
                              destinationId: item.id,
                              destinationName: item.title,
                              state: item.location,
                              country: item.country,
                              aiScore: item.ai_score,
                              budgetCategory: item.budget_range
                            }
                          })}
                          className="py-2.5 rounded-apple bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold transition-all flex items-center justify-center gap-1 shadow-sm"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Plan Trip</span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-3 mt-10">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  className="p-2 rounded-full border border-slate-200 dark:border-slate-800 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-500"
                >
                  <ArrowRight className="w-4 h-4 rotate-180" />
                </button>
                <span className="text-xs font-bold text-slate-500">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  className="p-2 rounded-full border border-slate-200 dark:border-slate-800 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-500"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

          </div>
        </div>

        {/* Filters Sidebar Column */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          <div className="glass-panel dark:glass-panel-dark rounded-apple-lg border border-slate-200/40 dark:border-slate-800/40 p-5 shadow-premium sticky top-24">
            <div className="flex justify-between items-center mb-6">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-sky-500" />
                <span>Advanced Filters</span>
              </span>
              <button
                onClick={() => {
                  setSelectedBudget('');
                  setSelectedStyle('');
                  setSelectedCategory('');
                  setSortBy('AI Recommended');
                  setSearchQuery('');
                  setSearchParams({});
                }}
                className="text-[11px] font-bold text-sky-500 hover:text-sky-650 transition-colors"
              >
                Reset All
              </button>
            </div>

            {/* Budget filter */}
            <div className="mb-6">
              <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-3 ml-1">
                Budget Tier
              </label>
              <div className="flex flex-col gap-1.5">
                {BUDGET_TIERS.map((tier) => (
                  <button
                    key={tier.value}
                    onClick={() => setSelectedBudget(selectedBudget === tier.value ? '' : tier.value)}
                    className={`px-4 py-2.5 rounded-apple text-xs font-semibold text-left border transition-all ${
                      selectedBudget === tier.value
                        ? 'border-sky-500 bg-sky-50/50 dark:bg-sky-950/20 text-sky-555 dark:text-sky-400 shadow-sm'
                        : 'border-slate-100 dark:border-slate-850 hover:bg-slate-50 dark:hover:bg-slate-900/50 text-slate-700 dark:text-slate-350'
                    }`}
                  >
                    {tier.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Travel style selection */}
            <div className="mb-6">
              <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-3 ml-1">
                Travel Type
              </label>
              <div className="flex flex-col gap-1.5">
                {TRAVEL_TYPES.map((style) => (
                  <button
                    key={style.value}
                    onClick={() => setSelectedStyle(selectedStyle === style.value ? '' : style.value)}
                    className={`px-4 py-2.5 rounded-apple text-xs font-semibold text-left border transition-all ${
                      selectedStyle === style.value
                        ? 'border-sky-500 bg-sky-50/50 dark:bg-sky-950/20 text-sky-555 dark:text-sky-400 shadow-sm'
                        : 'border-slate-100 dark:border-slate-850 hover:bg-slate-50 dark:hover:bg-slate-900/50 text-slate-700 dark:text-slate-350'
                    }`}
                  >
                    {style.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Category selection */}
            <div className="mb-6">
              <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-3 ml-1">
                Category
              </label>
              <div className="grid grid-cols-2 gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => setSelectedCategory(selectedCategory === cat.value ? '' : cat.value)}
                    className={`px-2 py-2 rounded-apple text-[11px] font-semibold text-center border transition-all ${
                      selectedCategory === cat.value
                        ? 'border-sky-500 bg-sky-50/50 dark:bg-sky-950/20 text-sky-655 dark:text-sky-400 shadow-sm'
                        : 'border-slate-100 dark:border-slate-850 hover:bg-slate-50 dark:hover:bg-slate-900/50 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sorting */}
            <div>
              <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-3 ml-1">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3.5 py-3 rounded-apple border border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-300 outline-none focus:border-sky-500"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Destinations;
