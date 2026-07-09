import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Heart,
  Search,
  Star,
  MapPin,
  ArrowRight,
  Sparkles,
  ChevronDown,
  AlertCircle,
  Compass
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { wishlistService, WishlistOut } from '../services/wishlistService';

export const Wishlist: React.FC = () => {
  const navigate = useNavigate();
  const [wishlistItems, setWishlistItems] = useState<WishlistOut[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'recent' | 'rating' | 'country' | 'budget'>('recent');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const fetchWishlist = async () => {
    try {
      setIsLoading(true);
      setErrorMsg(null);
      const data = await wishlistService.getWishlist();
      setWishlistItems(data);
    } catch (err) {
      console.error('Failed to load wishlist:', err);
      setErrorMsg('Failed to sync saved places. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Optimistic UI removal handler
  const handleRemoveItem = async (destinationId: number, title: string) => {
    // Keep a copy of previous state for rollback
    const previousItems = [...wishlistItems];
    
    // Optimistically update UI state
    setWishlistItems(prev => prev.filter(item => item.destination_id !== destinationId));
    triggerToast(`Removed "${title.split(',')[0]}" from Wishlist`);

    try {
      await wishlistService.removeFromWishlist(destinationId);
    } catch (err) {
      console.error('Failed to delete wishlist item:', err);
      // Rollback on failure
      setWishlistItems(previousItems);
      triggerToast('Failed to remove item. Rolling back changes...');
    }
  };

  // Parse numeric budget from string (e.g. "$49 / day" -> 49)
  const parseBudget = (budgetStr: string): number => {
    const num = parseInt(budgetStr.replace(/[^0-9]/g, ''));
    return isNaN(num) ? 0 : num;
  };

  // Filter & Sort Logic
  const processedItems = useMemo(() => {
    let result = [...wishlistItems];

    // Filter by search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(item => 
        item.destination.title.toLowerCase().includes(q) ||
        item.destination.country.toLowerCase().includes(q) ||
        item.destination.location.toLowerCase().includes(q)
      );
    }

    // Sort by criteria
    result.sort((a, b) => {
      if (sortBy === 'recent') {
        return b.id - a.id; // larger ID = more recently saved
      }
      if (sortBy === 'rating') {
        return b.destination.rating - a.destination.rating;
      }
      if (sortBy === 'country') {
        return a.destination.country.localeCompare(b.destination.country);
      }
      if (sortBy === 'budget') {
        return parseBudget(a.destination.budget_range) - parseBudget(b.destination.budget_range);
      }
      return 0;
    });

    return result;
  }, [wishlistItems, searchQuery, sortBy]);

  // Loading Skeletons layout
  const SkeletonLoader = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
      {[1, 2, 3].map(i => (
        <div key={i} className="glass-panel dark:glass-panel-dark h-96 border border-slate-200/30 dark:border-slate-800/30 rounded-apple-lg overflow-hidden">
          <div className="h-56 bg-slate-200 dark:bg-slate-800"></div>
          <div className="p-6 flex flex-col gap-3">
            <div className="h-5 w-2/3 bg-slate-200 dark:bg-slate-800 rounded"></div>
            <div className="h-3 w-1/2 bg-slate-200 dark:bg-slate-800 rounded"></div>
            <div className="h-10 w-full bg-slate-200 dark:bg-slate-800 rounded mt-2"></div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 min-h-screen font-sans relative text-slate-800 dark:text-slate-100">
      
      {/* Toast Alert popup banner */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-8 left-1/2 -translate-x-1/2 z-50 px-6 py-3 bg-slate-900/90 text-white text-xs font-bold rounded-full shadow-premium backdrop-blur-md border border-slate-700/30 flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-sky-400" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
        <div className="flex flex-col gap-2">
          <span className="px-3 py-1 bg-rose-500/10 text-rose-600 dark:text-rose-400 text-[10px] font-black uppercase rounded-apple tracking-wider w-fit">
            My Collection
          </span>
          <h1 className="text-3xl md:text-4xl font-black tracking-tight leading-none text-slate-900 dark:text-white">
            Saved Places & Wishlist
          </h1>
          <p className="text-xs text-slate-450 dark:text-slate-400 font-light">
            Collect destinations and review your favorite locations dynamically.
          </p>
        </div>

        {/* Search and Sort controls toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          {/* Search bar */}
          <div className="relative flex items-center bg-white dark:bg-slate-900 rounded-apple px-4 py-2 border border-slate-200/50 dark:border-slate-850 shadow-sm w-full sm:w-60 focus-within:ring-2 focus-within:ring-sky-500/10">
            <Search className="w-4 h-4 text-slate-400 mr-2.5 shrink-0" />
            <input
              type="text"
              placeholder="Search wishlist..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-0 outline-none text-xs w-full text-slate-800 dark:text-slate-200 font-sans"
            />
          </div>

          {/* Sort selection */}
          <div className="relative flex items-center bg-white dark:bg-slate-900 rounded-apple border border-slate-200/50 dark:border-slate-850 shadow-sm px-3.5 py-2">
            <span className="text-[10px] uppercase font-bold text-slate-400 mr-2 shrink-0">Sort By</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-transparent text-xs font-bold text-slate-700 dark:text-slate-300 outline-none border-0 p-0 pr-6 appearance-none cursor-pointer w-full select-none"
            >
              <option value="recent">Recently Saved</option>
              <option value="rating">Highest Rated</option>
              <option value="country">Country Name</option>
              <option value="budget">Lower Budget</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-500 absolute right-3 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Main content grid view */}
      {isLoading ? (
        <SkeletonLoader />
      ) : errorMsg ? (
        <div className="glass-panel dark:glass-panel-dark max-w-md mx-auto p-8 border border-slate-200/40 dark:border-slate-800/40 rounded-apple-lg text-center flex flex-col items-center gap-4 py-12">
          <AlertCircle className="w-8 h-8 text-rose-500" />
          <p className="text-sm font-semibold">{errorMsg}</p>
          <button
            onClick={fetchWishlist}
            className="premium-button-primary bg-sky-500 hover:bg-sky-600 px-6 py-2 text-xs font-bold"
          >
            Retry Sync
          </button>
        </div>
      ) : processedItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {processedItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="group relative glass-panel dark:glass-panel-dark rounded-apple-lg overflow-hidden border border-slate-200/40 dark:border-slate-800/40 shadow-sm hover:shadow-premium transition-all duration-300 flex flex-col h-[400px] justify-between cursor-pointer"
                onClick={() => navigate(`/destinations/${item.destination_id}`)}
              >
                
                {/* Visual Image Header */}
                <div className="relative h-52 overflow-hidden shrink-0">
                  <img
                    src={item.destination.image_url}
                    alt={item.destination.title}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80";
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent"></div>
                  
                  {/* Location badge */}
                  <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-full flex items-center gap-1.5 text-[10px] font-bold text-slate-850 dark:text-slate-200 shadow-sm">
                    <MapPin className="w-3.5 h-3.5 text-sky-500" />
                    <span>{item.destination.location}</span>
                  </div>

                  {/* Red Heart Removal Action float */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation(); // prevent card click nav
                      handleRemoveItem(item.destination_id, item.destination.title);
                    }}
                    className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md flex items-center justify-center text-rose-500 border border-slate-200/20 shadow-sm hover:scale-110 active:scale-95 transition-all duration-200 group-hover:shadow"
                    title="Remove from Wishlist"
                  >
                    <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
                  </button>
                </div>

                {/* Details Body */}
                <div className="p-5 flex-grow flex flex-col justify-between">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex justify-between items-start">
                      <h3 className="text-lg font-bold text-slate-850 dark:text-white group-hover:text-sky-500 transition-colors leading-tight">
                        {item.destination.title}
                      </h3>
                      <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 text-[10px] font-extrabold flex-shrink-0">
                        <Star className="w-3.5 h-3.5 fill-current text-amber-500" />
                        <span>{item.destination.rating}</span>
                      </div>
                    </div>

                    <p className="text-slate-450 dark:text-slate-400 text-[12px] leading-relaxed line-clamp-3 font-light">
                      {item.destination.description}
                    </p>
                  </div>

                  <div className="flex flex-col gap-3 mt-4">
                    <div className="h-px bg-slate-100 dark:bg-slate-900"></div>

                    <div className="flex justify-between items-center text-xs">
                      <div>
                        <span className="text-[10px] text-slate-400 block font-light leading-none mb-1">Country</span>
                        <strong className="text-slate-700 dark:text-slate-350">{item.destination.country}</strong>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 block font-light leading-none mb-1">Estimated Budget</span>
                        <strong className="text-slate-850 dark:text-sky-400 text-sm font-black">{item.destination.budget_range}</strong>
                      </div>
                    </div>
                    
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate('/planner', {
                          state: {
                            destinationId: item.destination_id,
                            destinationName: item.destination.title,
                            state: item.destination.location,
                            country: item.destination.country,
                            aiScore: item.destination.ai_score,
                            budgetCategory: item.destination.budget_range
                          }
                        });
                      }}
                      className="mt-3 w-full py-2 bg-sky-500 hover:bg-sky-600 text-white font-bold rounded text-[10px] uppercase flex items-center justify-center gap-1.5 transition-all"
                    >
                      <Compass className="w-3.5 h-3.5" />
                      <span>Plan Trip</span>
                    </button>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        /* Empty State */
        <div className="glass-panel dark:glass-panel-dark max-w-md mx-auto p-10 border border-slate-200/40 dark:border-slate-800/40 rounded-apple-lg shadow-premium text-center flex flex-col items-center gap-5 py-16">
          <div className="w-16 h-16 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center border border-rose-500/20">
            <Heart className="w-8 h-8 fill-rose-500 text-rose-500 animate-pulse" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-850 dark:text-white">Your Wishlist is Empty</h2>
            <p className="text-xs text-slate-450 dark:text-slate-400 leading-relaxed font-light mt-1.5 px-3">
              Start exploring destinations and tap the heart icon on your favorite places to save them here.
            </p>
          </div>
          <button
            onClick={() => navigate('/destinations')}
            className="premium-button-primary bg-sky-500 hover:bg-sky-650 mt-2 py-2.5 px-8 text-xs font-bold flex items-center gap-1.5 shadow-sm shadow-sky-500/15"
          >
            <span>Explore Destinations</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

    </div>
  );
};

export default Wishlist;
