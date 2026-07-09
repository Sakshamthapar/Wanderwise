import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  MapPin,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Check,
  AlertCircle,
  Plus,
  Minus,
  Loader2,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { destinationService } from '../services/destinationService';
import { plannerService, TripMember } from '../services/plannerService';
import { useAuth } from '../hooks/useAuth';

const STEP_TITLES = [
  'Destination & Name',
  'Travel Dates',
  'Travel Group',
  'Configure Budget',
  'Travel Interests',
  'Review Details',
  'Save Expedition'
];

const TRAVEL_GROUPS = [
  { id: 'Solo', title: 'Solo Traveler', desc: 'Exploring on your own terms' },
  { id: 'Couple', title: 'Couple', desc: 'Romantic or pair getaway' },
  { id: 'Family', title: 'Family', desc: 'Kid-friendly, memory-filled trips' },
  { id: 'Friends', title: 'Friends Group', desc: 'Social and fun adventures' },
  { id: 'Business', title: 'Business', desc: 'Work-focused with leisure slots' }
];

const INTERESTS = [
  { id: 'adventure', label: '🧗 Adventure' },
  { id: 'nature', label: '🌲 Nature' },
  { id: 'food', label: '🍲 Food & Dining' },
  { id: 'history', label: '🏛️ History & Culture' },
  { id: 'photography', label: '📸 Photography' },
  { id: 'shopping', label: '🛍️ Shopping' },
  { id: 'nightlife', label: '🍺 Nightlife' },
  { id: 'luxury', label: '💎 Luxury' },
  { id: 'wildlife', label: '🦁 Wildlife' },
  { id: 'road_trip', label: '🚗 Road Trips' },
  { id: 'beaches', label: '🏖️ Beaches' },
  { id: 'mountains', label: '⛰️ Mountains' },
  { id: 'hidden_gems', label: '⭐ Hidden Gems' }
];

const CURRENCIES = [
  { value: 'INR', symbol: '₹', label: 'Indian Rupee (INR)' },
  { value: 'USD', symbol: '$', label: 'US Dollar (USD)' },
  { value: 'EUR', symbol: '€', label: 'Euro (EUR)' },
  { value: 'GBP', symbol: '£', label: 'British Pound (GBP)' },
  { value: 'JPY', symbol: '¥', label: 'Japanese Yen (JPY)' }
];

export const Planner: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Dynamic database destinations lists
  const [dbDestinations, setDbDestinations] = useState<any[]>([]);
  const [destinationId, setDestinationId] = useState<number | null>(null);
  const [selectedState, setSelectedState] = useState<string>('');
  const [prefillData, setPrefillData] = useState<any>(null);
  const [isPrefillLoading, setIsPrefillLoading] = useState(false);
  const [createdTripId, setCreatedTripId] = useState<number | null>(null);
  
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  
  // Dialogs & Toast state
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Form State
  const [tripName, setTripName] = useState('');
  const [destination, setDestination] = useState('');
  const [country, setCountry] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [flexibleDates, setFlexibleDates] = useState(false);

  const [travelGroup, setTravelGroup] = useState('Solo');
  const [adultsCount, setAdultsCount] = useState(1);
  const [childrenCount, setChildrenCount] = useState(0);
  const [membersList, setMembersList] = useState<TripMember[]>([
    { member_name: user?.username || 'Myself', member_type: 'Adult', adult: true, child: false }
  ]);

  const [selectedCurrency, setSelectedCurrency] = useState('INR');
  const [budgetTier, setBudgetTier] = useState<'budget' | 'standard' | 'luxury'>('standard');
  const [manualBudget, setManualBudget] = useState(65000);
  
  // Interests (booleans for model)
  const [interestsMap, setInterestsMap] = useState<Record<string, boolean>>({
    adventure: false,
    nature: false,
    food: false,
    history: false,
    photography: false,
    shopping: false,
    nightlife: false,
    luxury: false,
    wildlife: false,
    road_trip: false,
    beaches: false,
    mountains: false,
    hidden_gems: false
  });

  // Errors state
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Dynamic computed Country -> State -> Destination dropdown options
  const dbCountries = useMemo(() => {
    return Array.from(new Set(dbDestinations.map(d => d.country))).sort();
  }, [dbDestinations]);

  const dbStates = useMemo(() => {
    if (!country) return [];
    return Array.from(new Set(
      dbDestinations
        .filter(d => d.country.toLowerCase() === country.toLowerCase())
        .map(d => d.location)
    )).sort();
  }, [dbDestinations, country]);

  const dbFilteredDestinations = useMemo(() => {
    if (!country) return [];
    let list = dbDestinations.filter(d => d.country.toLowerCase() === country.toLowerCase());
    if (selectedState) {
      list = list.filter(d => d.location.toLowerCase() === selectedState.toLowerCase());
    }
    return list.map(d => d.title).sort();
  }, [dbDestinations, country, selectedState]);

  const fetchPrefillDetails = async (destId: number) => {
    try {
      setIsPrefillLoading(true);
      const data = await plannerService.getPrefillData(destId);
      setPrefillData(data);
      if (data.budget_range) {
        const bCategory = data.budget_range.toLowerCase();
        if (bCategory.includes('luxury')) {
          setManualBudget(150000);
          setBudgetTier('luxury');
        } else if (bCategory.includes('budget') || bCategory.includes('economy')) {
          setManualBudget(25000);
          setBudgetTier('budget');
        } else {
          setManualBudget(65000);
          setBudgetTier('standard');
        }
      }
    } catch (err) {
      console.error("Failed to load prefill details for destination:", err);
    } finally {
      setIsPrefillLoading(false);
    }
  };

  // Effect to load DB destinations on mount
  useEffect(() => {
    const loadDestinations = async () => {
      try {
        const list = await destinationService.exploreDestinations();
        setDbDestinations(list);
      } catch (err) {
        console.error("Failed to load destinations for dropdowns:", err);
      }
    };
    loadDestinations();
  }, []);

  // Effect to handle navigation context prefill
  useEffect(() => {
    if (dbDestinations.length === 0) return;
    if (location.state && location.state.destinationId) {
      const { destinationId: destId, destinationName, state, country: cName, travelType, budgetCategory } = location.state;
      setDestinationId(destId);
      setDestination(destinationName);
      setSearchQuery(destinationName);
      setCountry(cName || '');
      setSelectedState(state || '');
      if (travelType) setTravelGroup(travelType);
      if (budgetCategory) {
        const bCat = budgetCategory.toLowerCase();
        if (bCat.includes('luxury')) {
          setManualBudget(150000);
          setBudgetTier('luxury');
        } else if (bCat.includes('budget') || bCat.includes('economy')) {
          setManualBudget(25000);
          setBudgetTier('budget');
        } else {
          setManualBudget(65000);
          setBudgetTier('standard');
        }
      }
      fetchPrefillDetails(destId);
    }
  }, [location.state, dbDestinations]);

  // Autocomplete Suggestions
  useEffect(() => {
    if (searchQuery.trim().length < 2) {
      setSuggestions([]);
      return;
    }
    const timer = setTimeout(async () => {
      try {
        const list = await destinationService.searchAutocomplete(searchQuery);
        setSuggestions(list);
      } catch (err) {
        console.error(err);
      }
    }, 250);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Set default trip name based on destination
  useEffect(() => {
    if (destination && !tripName) {
      setTripName(`Expedition to ${destination.split(',')[0]}`);
    }
  }, [destination]);

  // Adjust travelers list when count changes
  useEffect(() => {
    const list: TripMember[] = [];
    
    // Add adults
    for (let i = 0; i < adultsCount; i++) {
      const existing = membersList.filter(m => m.adult)[i];
      list.push(existing || {
        member_name: i === 0 ? (user?.username || 'Adult 1') : `Adult ${i + 1}`,
        member_type: 'Adult',
        adult: true,
        child: false
      });
    }

    // Add children
    for (let i = 0; i < childrenCount; i++) {
      const existing = membersList.filter(m => m.child)[i];
      list.push(existing || {
        member_name: `Child ${i + 1}`,
        member_type: 'Child',
        adult: false,
        child: true
      });
    }

    setMembersList(list);
  }, [adultsCount, childrenCount]);

  // Handle preset shifts in group selection
  useEffect(() => {
    setIsDirty(true);
    if (travelGroup === 'Solo') {
      setAdultsCount(1);
      setChildrenCount(0);
    } else if (travelGroup === 'Couple') {
      setAdultsCount(2);
      setChildrenCount(0);
    } else if (travelGroup === 'Family') {
      setAdultsCount(2);
      setChildrenCount(2);
    } else if (travelGroup === 'Friends') {
      setAdultsCount(4);
      setChildrenCount(0);
    } else if (travelGroup === 'Business') {
      setAdultsCount(2);
      setChildrenCount(0);
    }
  }, [travelGroup]);

  // Duration Calculator
  const durationDays = useMemo(() => {
    if (!startDate || !endDate) return 1;
    const start = new Date(startDate);
    const end = new Date(endDate);
    if (isNaN(start.getTime()) || isNaN(end.getTime())) return 1;
    const diff = end.getTime() - start.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24)) + 1;
    return days > 0 ? days : 1;
  }, [startDate, endDate]);

  // Trigger Local Warning Toast Alerts
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Warn on page refresh
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (isDirty && !isSaved) {
        e.preventDefault();
        e.returnValue = 'You have unsaved changes. Are you sure you want to discard your trip plan?';
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isDirty, isSaved]);

  // Step Validation logic
  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!destination.trim()) {
        newErrors.destination = 'Please target a travel destination.';
      } else {
        const matched = dbDestinations.find(d => d.title.toLowerCase() === destination.trim().toLowerCase());
        if (!matched) {
          newErrors.destination = 'Please select a valid destination from the database option filters.';
        } else if (!destinationId) {
          setDestinationId(matched.id);
        }
      }
      if (!tripName.trim()) {
        newErrors.tripName = 'Please enter an expedition name.';
      }
      if (!country.trim()) {
        newErrors.country = 'Please select or type a country name.';
      }
    } else if (step === 2) {
      const today = new Date();
      today.setHours(0,0,0,0);
      if (!startDate) {
        newErrors.startDate = 'Select departure date.';
      } else if (new Date(startDate) < today) {
        newErrors.startDate = 'Departure date cannot be in the past.';
      }
      if (!endDate) {
        newErrors.endDate = 'Select return date.';
      } else if (startDate && new Date(endDate) < new Date(startDate)) {
        newErrors.endDate = 'Return date cannot precede departure date.';
      }
    } else if (step === 3) {
      if (adultsCount < 1) {
        newErrors.adults = 'Must include at least 1 adult traveler.';
      }
      // Check that all names are entered
      const emptyNames = membersList.some(m => !m.member_name.trim());
      if (emptyNames) {
        newErrors.memberNames = 'All travelers must have a name.';
      }
    } else if (step === 4) {
      if (isNaN(manualBudget) || manualBudget <= 0) {
        newErrors.budget = 'Please enter a valid positive budget amount.';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isStepComplete = (step: number): boolean => {
    if (step === 1) {
      const matched = dbDestinations.find(d => d.title.toLowerCase() === destination.trim().toLowerCase());
      return !!destination.trim() && !!tripName.trim() && !!country.trim() && !!matched;
    }
    if (step === 2) {
      if (!startDate || !endDate) return false;
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return new Date(startDate) >= today && new Date(endDate) >= new Date(startDate);
    }
    if (step === 3) {
      return adultsCount >= 1 && membersList.every(m => !!m.member_name.trim());
    }
    if (step === 4) {
      return manualBudget > 0;
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, 7));
      if (currentStep === 6) {
        // Step 6 completed, handle saving in Step 7
        saveTripToDB();
      }
    } else {
      triggerToast('Please resolve validation errors before continuing.');
    }
  };

  const handlePrev = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };



  const handleInterestToggle = (id: string) => {
    setInterestsMap(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
    setIsDirty(true);
  };

  const handleSaveSearch = (term: string) => {
    try {
      const saved = localStorage.getItem('ww_recent_planner_searches');
      const prev: string[] = saved ? JSON.parse(saved) : [];
      const updated = [term, ...prev.filter((t) => t !== term)].slice(0, 3);
      localStorage.setItem('ww_recent_planner_searches', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const handleMemberNameChange = (idx: number, name: string) => {
    setMembersList(prev => {
      const updated = [...prev];
      updated[idx] = { ...updated[idx], member_name: name };
      return updated;
    });
    setIsDirty(true);
  };

  const saveTripToDB = async () => {
    try {
      setIsSubmitting(true);
      setErrors({});

      // Format interest summary string
      const summaryList = Object.keys(interestsMap)
        .filter(k => interestsMap[k])
        .map(k => INTERESTS.find(i => i.id === k)?.label || k);

      const payload = {
        trip_name: tripName,
        destination_name: destination,
        country: country,
        start_date: startDate,
        end_date: endDate,
        travel_type: travelGroup,
        budget: manualBudget,
        currency: selectedCurrency,
        status: 'Planned',
        destination_id: destinationId || undefined,
        preferences: {
          interests: summaryList.join(', '),
          food: interestsMap.food,
          adventure: interestsMap.adventure,
          history: interestsMap.history,
          nature: interestsMap.nature,
          photography: interestsMap.photography,
          shopping: interestsMap.shopping,
          nightlife: interestsMap.nightlife,
          luxury: interestsMap.luxury,
          wildlife: interestsMap.wildlife,
          beaches: interestsMap.beaches,
          mountains: interestsMap.mountains,
          road_trip: interestsMap.road_trip,
          hidden_gems: interestsMap.hidden_gems
        },
        members: membersList.map(m => ({
          member_name: m.member_name,
          member_type: m.member_type || (m.adult ? 'Adult' : 'Child'),
          adult: m.adult,
          child: m.child
        }))
      };

      const res = await plannerService.createTrip(payload);
      setCreatedTripId(res.id);
      handleSaveSearch(destination);
      setIsSaved(true);
      setIsDirty(false);
      setCurrentStep(7);
      triggerToast('Trip successfully persisted to WanderWise database!');
    } catch (err: any) {
      console.error('Failed to create trip:', err);
      setErrors({ global: err.response?.data?.detail || 'Connection failure. Failed to save trip schedule.' });
      setCurrentStep(6); // stay on review step
    } finally {
      setIsSubmitting(false);
    }
  };

  const currencySymbol = CURRENCIES.find((c) => c.value === selectedCurrency)?.symbol || '₹';

  // Handle back trigger with safety check
  const handleCancelClick = () => {
    if (isDirty) {
      setShowCancelModal(true);
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-24 min-h-screen font-sans relative">
      
      {/* Toast Alert message */}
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
      <div className="text-center mb-12 flex flex-col items-center gap-2">
        <span className="px-3 py-1 bg-sky-500/10 text-sky-650 dark:text-sky-400 text-[10px] font-black uppercase rounded-apple tracking-wider">
          Travel Planner Wizard
        </span>
        <h1 className="text-3xl font-black text-slate-850 dark:text-white leading-none">
          Co-Create Your Expedition
        </h1>
        <p className="text-xs text-slate-450 dark:text-slate-400 font-light mt-1">
          Tell us about your next dream sights and let the system index your plan.
        </p>
      </div>

      {/* Main wizard grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Step Wizard Container */}
        <div className="lg:col-span-8 flex flex-col gap-6 w-full">
          
          {/* Progress Header */}
          {currentStep <= 6 && (
            <div className="glass-panel dark:glass-panel-dark border border-slate-200/40 dark:border-slate-800/40 p-5 rounded-apple-lg shadow-sm flex items-center justify-between">
              <span className="text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest">
                Step {currentStep} of 6 — {STEP_TITLES[currentStep - 1]}
              </span>
              <div className="flex gap-1.5 h-1.5 w-32 bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden">
                {[1, 2, 3, 4, 5, 6].map((s) => (
                  <div
                    key={s}
                    className={`h-full flex-grow transition-all duration-300 ${
                      s <= currentStep ? 'bg-sky-500' : 'bg-slate-250 dark:bg-slate-800'
                    }`}
                  ></div>
                ))}
              </div>
            </div>
          )}

          {/* Stepper Error Summary Banner */}
          {errors.global && (
            <div className="px-4 py-3.5 bg-rose-50 dark:bg-rose-955/20 border border-rose-100 dark:border-rose-900/40 rounded-apple text-xs text-rose-600 dark:text-rose-400 font-semibold flex items-center gap-2 shadow-sm animate-fade-in">
              <AlertCircle className="w-4 h-4" />
              <span>{errors.global}</span>
            </div>
          )}

          {/* Stepper Panels */}
          <div className="glass-panel dark:glass-panel-dark border border-slate-200/40 dark:border-slate-800/40 p-6 md:p-8 rounded-apple-lg shadow-premium flex flex-col gap-6 relative min-h-[400px] justify-between">
            
            <AnimatePresence mode="wait">
              {/* STEP 1: DESTINATION & NAME */}
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex flex-col gap-5 w-full"
                >
                  <div>
                    <h3 className="text-base font-extrabold text-slate-850 dark:text-white mb-1.5">Where would you like to explore?</h3>
                    <p className="text-[11px] text-slate-450 font-light mb-4">Choose a preset site or input custom cities/locations, and name your journey.</p>
                  </div>

                  <div className="flex flex-col gap-4">
                    {/* Destination Search input */}
                    <div className="relative">
                      <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-1.5 ml-1">
                        Destination Target
                      </label>
                      <div className="relative flex items-center bg-white dark:bg-slate-900 rounded-apple border border-slate-200 dark:border-slate-850 focus-within:ring-2 focus-within:ring-sky-500/10 focus-within:border-sky-500 shadow-sm transition-all duration-300">
                        <MapPin className="w-4 h-4 text-sky-500 ml-4 shrink-0" />
                        <input
                          type="text"
                          placeholder="Search country, city, or island (e.g. Bali, Kyoto)"
                          value={searchQuery}
                          onChange={(e) => {
                            setSearchQuery(e.target.value);
                            setDestination(e.target.value);
                            setIsDirty(true);
                          }}
                          className="w-full bg-transparent border-0 outline-none text-xs text-slate-800 dark:text-slate-100 placeholder:text-slate-450 px-3.5 py-4 font-sans"
                        />
                        {searchQuery && (
                          <button
                            type="button"
                            onClick={() => {
                              setSearchQuery('');
                              setDestination('');
                              setSuggestions([]);
                            }}
                            className="mr-3 p-1 text-slate-400 hover:text-slate-600 rounded-full"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      {errors.destination && (
                        <span className="text-[10px] text-rose-500 font-semibold block mt-1 ml-1">{errors.destination}</span>
                      )}

                      {/* Autocomplete Suggestions */}
                      {suggestions.length > 0 && (
                        <div className="absolute left-0 right-0 mt-1.5 z-30 glass-panel dark:glass-panel-dark border border-slate-200/50 dark:border-slate-800/60 rounded-apple-lg shadow-premium p-1.5 flex flex-col">
                          {suggestions.map((item, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => {
                                const titlePart = item.split(',')[0].trim();
                                const match = dbDestinations.find(
                                  d => d.title.toLowerCase() === titlePart.toLowerCase()
                                );
                                if (match) {
                                  setDestination(match.title);
                                  setSearchQuery(match.title);
                                  setCountry(match.country);
                                  setSelectedState(match.location);
                                  setDestinationId(match.id);
                                  fetchPrefillDetails(match.id);
                                } else {
                                  setDestination(item);
                                  setSearchQuery(item);
                                }
                                setSuggestions([]);
                              }}
                              className="flex items-center gap-3 px-4 py-3 rounded-apple text-left hover:bg-slate-55 dark:hover:bg-slate-900 transition-colors text-xs font-semibold text-slate-750 dark:text-slate-350"
                            >
                              <MapPin className="w-3.5 h-3.5 text-sky-500" />
                              <span>{item}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Dependent Dropdowns */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* Country Select */}
                      <div>
                        <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-1.5 ml-1">
                          Country
                        </label>
                        <select
                          value={country}
                          onChange={(e) => {
                            const c = e.target.value;
                            setCountry(c);
                            setSelectedState('');
                            setDestination('');
                            setDestinationId(null);
                            setPrefillData(null);
                            setIsDirty(true);
                          }}
                          className="w-full px-4 py-3.5 rounded-apple border border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-350 outline-none focus:border-sky-500 shadow-sm"
                        >
                          <option value="">-- Choose Country --</option>
                          {dbCountries.map((c) => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                        {errors.country && (
                          <span className="text-[10px] text-rose-500 font-semibold block mt-1 ml-1">{errors.country}</span>
                        )}
                      </div>

                      {/* State Select */}
                      <div>
                        <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-1.5 ml-1">
                          State / Region
                        </label>
                        <select
                          value={selectedState}
                          disabled={!country}
                          onChange={(e) => {
                            const sVal = e.target.value;
                            setSelectedState(sVal);
                            setDestination('');
                            setDestinationId(null);
                            setPrefillData(null);
                            setIsDirty(true);
                          }}
                          className="w-full px-4 py-3.5 rounded-apple border border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-350 outline-none focus:border-sky-500 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <option value="">-- Choose State --</option>
                          {dbStates.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </div>

                      {/* Destination Select */}
                      <div>
                        <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-1.5 ml-1">
                          Destination City
                        </label>
                        <select
                          value={destination}
                          disabled={!selectedState}
                          onChange={(e) => {
                            const dVal = e.target.value;
                            setDestination(dVal);
                            const match = dbDestinations.find(
                              d => d.title.toLowerCase() === dVal.toLowerCase() && d.country.toLowerCase() === country.toLowerCase()
                            );
                            if (match) {
                              setDestinationId(match.id);
                              fetchPrefillDetails(match.id);
                            }
                            setIsDirty(true);
                          }}
                          className="w-full px-4 py-3.5 rounded-apple border border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-350 outline-none focus:border-sky-500 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <option value="">-- Choose Destination --</option>
                          {dbFilteredDestinations.map((dVal) => (
                            <option key={dVal} value={dVal}>{dVal}</option>
                          ))}
                        </select>
                        {errors.destination && (
                          <span className="text-[10px] text-rose-500 font-semibold block mt-1 ml-1">{errors.destination}</span>
                        )}
                      </div>
                    </div>

                    {/* Trip Name input */}
                    <div>
                      <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-1.5 ml-1">
                        Trip Expedition Name
                      </label>
                      <div className="relative flex items-center bg-white dark:bg-slate-900 rounded-apple border border-slate-200 dark:border-slate-850 focus-within:ring-2 focus-within:ring-sky-500/10 focus-within:border-sky-500 shadow-sm">
                        <input
                          type="text"
                          placeholder="e.g. My Summer Escapade"
                          value={tripName}
                          onChange={(e) => { setTripName(e.target.value); setIsDirty(true); }}
                          className="w-full bg-transparent border-0 outline-none text-xs text-slate-800 dark:text-slate-100 px-4 py-3.5 font-sans"
                        />
                      </div>
                      {errors.tripName && (
                        <span className="text-[10px] text-rose-500 font-semibold block mt-1 ml-1">{errors.tripName}</span>
                      )}
                    </div>
                  </div>

                  {/* Itinerary & Destination Showcase Preview */}
                  {isPrefillLoading && (
                    <div className="flex items-center gap-2.5 p-4 bg-slate-50 dark:bg-slate-900 border rounded-apple animate-pulse">
                      <Loader2 className="w-4 h-4 text-sky-500 animate-spin" />
                      <span className="text-slate-400 text-xs">Syncing prefill destinations metadata...</span>
                    </div>
                  )}

                  {prefillData && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-5 bg-sky-500/5 dark:bg-slate-900/50 border border-sky-500/10 dark:border-slate-800 rounded-apple-lg flex flex-col gap-4"
                    >
                      <div className="flex justify-between items-center pb-2 border-b border-slate-200/30">
                        <span className="text-[10px] font-black uppercase text-sky-650 dark:text-sky-400 tracking-wider">
                          ✨ Destination Showcase
                        </span>
                        <span className="text-[9px] text-slate-400 font-semibold">Database Verified</span>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-sans">
                        <div>
                          <span className="text-slate-400 block font-light leading-none mb-1">Best Season</span>
                          <strong className="text-slate-700 dark:text-slate-350">{prefillData.best_season || 'N/A'}</strong>
                        </div>
                        <div>
                          <span className="text-slate-400 block font-light leading-none mb-1">Weather Outlook</span>
                          <strong className="text-slate-700 dark:text-slate-350">{prefillData.weather_temp || 'N/A'}</strong>
                        </div>
                        <div>
                          <span className="text-slate-400 block font-light leading-none mb-1">Suggested Duration</span>
                          <strong className="text-slate-700 dark:text-slate-350">3 Days Recommended</strong>
                        </div>
                        <div>
                          <span className="text-slate-400 block font-light leading-none mb-1">Hotels Available</span>
                          <strong className="text-slate-700 dark:text-slate-350">{prefillData.hotels?.length || 0} Registered</strong>
                        </div>
                      </div>

                      <div className="h-px bg-slate-100 dark:bg-slate-800/40"></div>

                      {/* Attractions list preview */}
                      <div>
                        <span className="block text-[9px] uppercase font-bold text-slate-450 mb-2">Popular Attractions Sights</span>
                        <div className="flex flex-wrap gap-1.5">
                          {prefillData.attractions && prefillData.attractions.length > 0 ? (
                            prefillData.attractions.map((a: any) => (
                              <span key={a.id} className="px-2.5 py-1 bg-white dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800 rounded font-semibold text-[10px]">
                                🎡 {a.name}
                              </span>
                            ))
                          ) : (
                            <span className="italic text-slate-400 font-light">None loaded in database</span>
                          )}
                        </div>
                      </div>

                      {/* Hotels list preview */}
                      <div>
                        <span className="block text-[9px] uppercase font-bold text-slate-450 mb-2">Nearby Premium Accommodations</span>
                        <div className="flex flex-wrap gap-1.5">
                          {prefillData.hotels && prefillData.hotels.length > 0 ? (
                            prefillData.hotels.map((h: any) => (
                              <span key={h.id} className="px-2.5 py-1 bg-white dark:bg-slate-955 border border-slate-200/50 dark:border-slate-800 rounded font-semibold text-[10px]">
                                🏨 {h.name} ({h.category})
                              </span>
                            ))
                          ) : (
                            <span className="italic text-slate-400 font-light">None loaded in database</span>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}

              {/* STEP 2: DATES */}
              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex flex-col gap-5 w-full"
                >
                  <div>
                    <h3 className="text-base font-extrabold text-slate-850 dark:text-white mb-1.5">When are you traveling?</h3>
                    <p className="text-[11px] text-slate-450 font-light mb-4">Set departure and return dates. Dates are automatically compiled into a duration limit.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-1.5 ml-1">
                        Departure Date
                      </label>
                      <div className="relative flex items-center bg-white dark:bg-slate-900 rounded-apple border border-slate-200 dark:border-slate-850 focus-within:ring-2 focus-within:ring-sky-500/10 shadow-sm">
                        <input
                          type="date"
                          value={startDate}
                          onChange={(e) => { setStartDate(e.target.value); setIsDirty(true); }}
                          className="w-full bg-transparent border-0 outline-none text-xs text-slate-800 dark:text-slate-100 px-4 py-3.5 font-sans"
                        />
                      </div>
                      {errors.startDate && (
                        <span className="text-[10px] text-rose-500 font-semibold block mt-1 ml-1">{errors.startDate}</span>
                      )}
                    </div>

                    <div>
                      <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-1.5 ml-1">
                        Return Date
                      </label>
                      <div className="relative flex items-center bg-white dark:bg-slate-900 rounded-apple border border-slate-200 dark:border-slate-850 focus-within:ring-2 focus-within:ring-sky-500/10 shadow-sm">
                        <input
                          type="date"
                          value={endDate}
                          onChange={(e) => { setEndDate(e.target.value); setIsDirty(true); }}
                          className="w-full bg-transparent border-0 outline-none text-xs text-slate-800 dark:text-slate-100 px-4 py-3.5 font-sans"
                        />
                      </div>
                      {errors.endDate && (
                        <span className="text-[10px] text-rose-500 font-semibold block mt-1 ml-1">{errors.endDate}</span>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-between items-center bg-slate-55 dark:bg-slate-900/50 p-4 rounded-apple border border-slate-200/25 dark:border-slate-850/50 mt-2">
                    <div>
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">Total Duration</span>
                      <span className="text-[11px] text-slate-450 font-light mt-0.5 block">Computed automatically from selection dates.</span>
                    </div>
                    <span className="px-4 py-1.5 bg-sky-500/10 text-sky-600 dark:text-sky-400 rounded-apple text-xs font-black">
                      {durationDays} Days
                    </span>
                  </div>

                  {/* Flexible dates toggle */}
                  <div className="flex items-center justify-between p-2 mt-1">
                    <div>
                      <strong className="text-xs font-bold text-slate-800 dark:text-slate-200 block">My dates are flexible</strong>
                      <span className="text-[10px] text-slate-400 font-light mt-0.5 block">AI companion will search optimized pricing slots ±3 days.</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={flexibleDates}
                        onChange={(e) => { setFlexibleDates(e.target.checked); setIsDirty(true); }}
                        className="sr-only peer"
                      />
                      <div className="w-9 h-5 bg-slate-250 dark:bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-350 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-sky-500"></div>
                    </label>
                  </div>
                </motion.div>
              )}

              {/* STEP 3: TRAVEL GROUP & CUSTOM MEMBERS */}
              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex flex-col gap-5 w-full animate-fade-in"
                >
                  <div>
                    <h3 className="text-base font-extrabold text-slate-850 dark:text-white mb-1.5">Who is joining you?</h3>
                    <p className="text-[11px] text-slate-450 font-light mb-4">Select travel composition, adjust adult/child numbers, and customize names.</p>
                  </div>

                  {/* Preset Group Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                    {TRAVEL_GROUPS.map((group) => (
                      <div
                        key={group.id}
                        onClick={() => setTravelGroup(group.id)}
                        className={`p-3 rounded-apple border transition-all cursor-pointer flex flex-col gap-1 text-center items-center justify-center ${
                          travelGroup === group.id
                            ? 'border-sky-500 bg-sky-50/50 dark:bg-sky-950/20 text-sky-600 dark:text-sky-400 font-semibold shadow-sm'
                            : 'border-slate-200/50 dark:border-slate-850 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900/50'
                        }`}
                      >
                        <strong className="text-xs font-bold block">{group.title}</strong>
                      </div>
                    ))}
                  </div>

                  {/* Quantity adjustments */}
                  {travelGroup !== 'Solo' && travelGroup !== 'Couple' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 bg-slate-55 dark:bg-slate-900/50 border border-slate-200/25 dark:border-slate-850/50 rounded-apple mt-1">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-xs font-bold block text-slate-800 dark:text-slate-200">Number of Adults</span>
                          <span className="text-[10px] text-slate-450 dark:text-slate-400 block font-light">Age 13 or above</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => { setAdultsCount(prev => Math.max(1, prev - 1)); setIsDirty(true); }}
                            className="w-7 h-7 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-slate-50"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-xs font-extrabold text-slate-800 dark:text-white w-4 text-center">{adultsCount}</span>
                          <button
                            type="button"
                            onClick={() => { setAdultsCount(prev => Math.min(10, prev + 1)); setIsDirty(true); }}
                            className="w-7 h-7 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-slate-50"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-xs font-bold block text-slate-800 dark:text-slate-200">Children</span>
                          <span className="text-[10px] text-slate-450 dark:text-slate-400 block font-light">Ages 2 - 12</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => { setChildrenCount(prev => Math.max(0, prev - 1)); setIsDirty(true); }}
                            className="w-7 h-7 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-slate-50"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-xs font-extrabold text-slate-800 dark:text-white w-4 text-center">{childrenCount}</span>
                          <button
                            type="button"
                            onClick={() => { setChildrenCount(prev => Math.min(10, prev + 1)); setIsDirty(true); }}
                            className="w-7 h-7 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-slate-50"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Interactive Name List input */}
                  <div>
                    <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-2 ml-1">
                      Travelers Member Names List
                    </label>
                    <div className="flex flex-col gap-3 max-h-56 overflow-y-auto pr-1">
                      {membersList.map((member, idx) => (
                        <div key={idx} className="flex gap-3 items-center bg-white dark:bg-slate-900 p-2.5 rounded-apple border border-slate-200 dark:border-slate-850 shadow-sm">
                          <div className="w-7 h-7 rounded-full bg-sky-500/10 text-sky-500 flex items-center justify-center text-[10px] font-extrabold shrink-0">
                            {member.adult ? 'A' : 'C'}{idx + 1}
                          </div>
                          <input
                            type="text"
                            value={member.member_name}
                            onChange={(e) => handleMemberNameChange(idx, e.target.value)}
                            placeholder={member.adult ? `Adult Name (e.g. John Doe)` : `Child Name`}
                            className="w-full bg-transparent border-0 outline-none text-xs text-slate-800 dark:text-slate-100 placeholder:text-slate-400 font-sans"
                          />
                          <span className="text-[9px] px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-450 dark:text-slate-400 rounded-full font-bold uppercase shrink-0">
                            {member.adult ? 'Adult' : 'Child'}
                          </span>
                        </div>
                      ))}
                    </div>
                    {errors.memberNames && (
                      <span className="text-[10px] text-rose-500 font-semibold block mt-2 ml-1">{errors.memberNames}</span>
                    )}
                  </div>
                </motion.div>
              )}

              {/* STEP 4: BUDGET SELECTOR */}
              {currentStep === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex flex-col gap-5 w-full"
                >
                  <div>
                    <h3 className="text-base font-extrabold text-slate-850 dark:text-white mb-1.5">Configure your budget scale</h3>
                    <p className="text-[11px] text-slate-450 font-light mb-4">Set currency preferences, budget scales, and manual parameters.</p>
                  </div>

                  {/* Currency Selector */}
                  <div>
                    <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-2 ml-1">
                      Currency Indicator
                    </label>
                    <div className="flex gap-2 flex-wrap">
                      {CURRENCIES.map((curr) => (
                        <button
                          key={curr.value}
                          type="button"
                          onClick={() => { setSelectedCurrency(curr.value); setIsDirty(true); }}
                          className={`px-4 py-2.5 rounded-apple text-xs font-bold border transition-all ${
                            selectedCurrency === curr.value
                              ? 'border-sky-500 bg-sky-50/50 dark:bg-sky-950/20 text-sky-600 dark:text-sky-400 shadow-sm'
                              : 'border-slate-200/60 dark:border-slate-850 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          <span className="mr-1">{curr.symbol}</span>
                          <span>{curr.value}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Budget scale selection */}
                  <div>
                    <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-2 ml-1">
                      Budget Scale Selection
                    </label>
                    
                    <div className="flex gap-2">
                      {([
                        { id: 'budget', label: 'Budget Friendly', min: 25000 },
                        { id: 'standard', label: 'Standard Tier', min: 65000 },
                        { id: 'luxury', label: 'Luxury Elite', min: 250000 }
                      ] as const).map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => {
                            setBudgetTier(t.id);
                            setManualBudget(t.min);
                            setIsDirty(true);
                          }}
                          className={`flex-grow py-3 rounded-apple text-xs font-bold border transition-all ${
                            budgetTier === t.id
                              ? 'border-sky-500 bg-sky-50/50 dark:bg-sky-950/20 text-sky-655 dark:text-sky-400 shadow-sm'
                              : 'border-slate-200/60 dark:border-slate-850 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-col gap-3">
                      <div className="flex justify-between items-center px-1">
                        <span className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Manual Input Range</span>
                        <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-900 px-3 py-1.5 rounded border border-slate-200/30">
                          <span className="text-xs font-extrabold text-slate-500">{currencySymbol}</span>
                          <input
                            type="number"
                            value={manualBudget}
                            onChange={(e) => {
                              const v = parseFloat(e.target.value);
                              setManualBudget(isNaN(v) ? 0 : v);
                              setIsDirty(true);
                            }}
                            className="bg-transparent text-xs outline-none w-20 text-slate-800 dark:text-slate-100 font-extrabold text-right border-0 p-0"
                          />
                        </div>
                      </div>

                      <input
                        type="range"
                        min={budgetTier === 'budget' ? 10000 : budgetTier === 'standard' ? 50000 : 200000}
                        max={budgetTier === 'budget' ? 50000 : budgetTier === 'standard' ? 200000 : 1000000}
                        step={5000}
                        value={manualBudget}
                        onChange={(e) => { setManualBudget(parseInt(e.target.value)); setIsDirty(true); }}
                        className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer mt-2 accent-sky-500"
                      />
                      {errors.budget && (
                        <span className="text-[10px] text-rose-500 font-semibold block mt-1 ml-1">{errors.budget}</span>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STEP 5: TRAVEL INTERESTS */}
              {currentStep === 5 && (
                <motion.div
                  key="step5"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex flex-col gap-5 w-full animate-fade-in"
                >
                  <div>
                    <h3 className="text-base font-extrabold text-slate-850 dark:text-white mb-1.5">What are your interests?</h3>
                    <p className="text-[11px] text-slate-450 font-light mb-4">Choose multiple preference anchors to co-pilot details customization.</p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 max-h-72 overflow-y-auto pr-1">
                    {INTERESTS.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => handleInterestToggle(item.id)}
                        className={`p-4 rounded-apple border transition-all cursor-pointer flex flex-col justify-between h-20 shadow-sm relative overflow-hidden group ${
                          interestsMap[item.id]
                            ? 'border-sky-500 bg-sky-50/50 dark:bg-sky-950/20 text-sky-600 dark:text-sky-400 font-bold shadow-sm'
                            : 'border-slate-200/50 dark:border-slate-850 text-slate-700 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-900/50'
                        }`}
                      >
                        <span className="text-xs font-bold block">{item.label}</span>
                        {interestsMap[item.id] && (
                          <div className="absolute right-2 bottom-2 w-4 h-4 bg-sky-500 rounded-full flex items-center justify-center text-white">
                            <Check className="w-2.5 h-2.5 font-bold" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* STEP 6: COMPLETE REVIEW */}
              {currentStep === 6 && (
                <motion.div
                  key="step6"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex flex-col gap-5 w-full"
                >
                  <div>
                    <h3 className="text-base font-extrabold text-slate-850 dark:text-white mb-1.5">Review your travel parameters</h3>
                    <p className="text-[11px] text-slate-450 font-light mb-4">Confirm all details before persisting to WanderWise registry database.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans leading-relaxed">
                    <div className="p-4 bg-slate-55 dark:bg-slate-900/50 rounded-apple border border-slate-200/20 dark:border-slate-800/40 flex flex-col gap-2">
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">Expedition Details</span>
                      <div>Name: <strong className="text-slate-800 dark:text-slate-100 font-extrabold">{tripName}</strong></div>
                      <div>Destination: <strong className="text-slate-850 dark:text-slate-100 font-extrabold">{destination}</strong></div>
                      <div>Country: <strong className="text-slate-850 dark:text-slate-100 font-bold">{country}</strong></div>
                      <div>Dates: <strong className="text-slate-850 dark:text-slate-100 font-bold">{startDate} to {endDate}</strong></div>
                      <div>Duration: <span className="px-2.5 py-0.5 bg-sky-500/10 text-sky-500 rounded-full font-bold">{durationDays} Days</span></div>
                    </div>

                    <div className="p-4 bg-slate-55 dark:bg-slate-900/50 rounded-apple border border-slate-200/20 dark:border-slate-800/40 flex flex-col gap-2">
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">Traveler Composition</span>
                      <div>Travel Type: <strong className="text-slate-850 dark:text-slate-100 font-extrabold">{travelGroup}</strong></div>
                      <div>Total Count: <strong className="text-slate-850 dark:text-slate-100 font-bold">{membersList.length} Travelers</strong></div>
                      <div className="mt-1 flex flex-col gap-1">
                        <span className="text-[8px] uppercase tracking-wider text-slate-400 font-black">Members:</span>
                        <div className="max-h-24 overflow-y-auto flex flex-wrap gap-1.5 mt-0.5">
                          {membersList.map((m, idx) => (
                            <span key={idx} className="px-2 py-0.5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded text-[9px] font-medium text-slate-655 dark:text-slate-350">
                              {m.member_name} ({m.adult ? 'Adult' : 'Child'})
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="md:col-span-2 p-4 bg-slate-55 dark:bg-slate-900/50 rounded-apple border border-slate-200/20 dark:border-slate-800/40 grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block mb-1">Financial Parameters</span>
                        <div>Allocated budget: <strong className="text-slate-900 dark:text-white text-sm font-black">{currencySymbol}{manualBudget.toLocaleString()}</strong></div>
                        <div>Currency: <strong className="text-slate-850 dark:text-slate-200 font-bold">{selectedCurrency}</strong></div>
                      </div>

                      <div>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block mb-1">Travel Style Interests</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {Object.keys(interestsMap).some(k => interestsMap[k]) ? (
                            Object.keys(interestsMap)
                              .filter(k => interestsMap[k])
                              .map(k => (
                                <span key={k} className="px-2 py-0.5 bg-sky-500/10 text-sky-655 dark:text-sky-400 rounded-full text-[9px] font-extrabold uppercase tracking-wider">
                                  {INTERESTS.find(i => i.id === k)?.label.split(' ')[1] || k}
                                </span>
                              ))
                          ) : (
                            <span className="text-slate-400 italic">No specific interest styles selected.</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STEP 7: SAVE SUCCESS & SKELETON */}
              {currentStep === 7 && (
                <motion.div
                  key="step7"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center text-center p-6 py-10"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-6 shadow-sm border border-emerald-500/20">
                    <Check className="w-8 h-8 font-black animate-bounce" />
                  </div>
                  <h3 className="text-xl font-black text-slate-850 dark:text-white mb-2 leading-none">Adventure Awaits!</h3>
                  <p className="text-xs text-slate-450 dark:text-slate-400 max-w-sm font-light mb-8 leading-relaxed">
                    Your scheduled expedition plan has been successfully written and indexed inside the PostgreSQL database registry.
                  </p>

                  <div className="flex gap-4">
                    <button
                      onClick={() => navigate('/saved-trips', { state: { openTripId: createdTripId } })}
                      className="premium-button-primary bg-sky-500 hover:bg-sky-600 px-6 py-2.5 text-xs font-bold shadow-sm"
                    >
                      Go to My Trips
                    </button>
                    <button
                      onClick={() => {
                        // Reset form state
                        setTripName('');
                        setDestination('');
                        setCountry('');
                        setSearchQuery('');
                        setStartDate('');
                        setEndDate('');
                        setTravelGroup('Solo');
                        setAdultsCount(1);
                        setChildrenCount(0);
                        setManualBudget(65000);
                        setInterestsMap({
                          adventure: false, nature: false, food: false, history: false, photography: false,
                          shopping: false, nightlife: false, luxury: false, wildlife: false, road_trip: false,
                          beaches: false, mountains: false, hidden_gems: false
                        });
                        setIsSaved(false);
                        setIsDirty(false);
                        setCurrentStep(1);
                      }}
                      className="px-6 py-2.5 rounded-apple border border-slate-200 dark:border-slate-850 text-slate-700 dark:text-slate-350 text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
                    >
                      Plan Another Trip
                    </button>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>

            {/* Stepper Navigation triggers footer */}
            {currentStep <= 6 && (
              <div className="flex justify-between items-center border-t border-slate-200/40 dark:border-slate-800/40 pt-5 mt-6 shrink-0">
                <button
                  type="button"
                  onClick={handleCancelClick}
                  className="px-4 py-2 rounded-apple border border-transparent hover:bg-rose-50 dark:hover:bg-rose-955/20 text-rose-600 text-xs font-bold transition-all"
                >
                  Cancel Plan
                </button>

                <div className="flex gap-3">
                  {currentStep > 1 && (
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="px-4.5 py-2 rounded-apple border border-slate-200/50 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-655 dark:text-slate-350 text-xs font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={isSubmitting || !isStepComplete(currentStep)}
                    className={`py-2 px-5 text-xs font-bold flex items-center gap-1.5 shadow-sm rounded-apple transition-all duration-300 ${
                      isStepComplete(currentStep)
                        ? 'bg-sky-500 hover:bg-sky-600 text-white'
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-405 dark:text-slate-500 cursor-not-allowed border border-slate-350/10'
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Saving...</span>
                      </>
                    ) : (
                      <>
                        <span>{currentStep === 6 ? 'Confirm & Save' : 'Next'}</span>
                        <ChevronRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Live Trip Summary Viewport (Col-span 4) */}
        {currentStep <= 6 && (
          <div className="lg:col-span-4 flex flex-col gap-6 w-full sticky top-24">
            <div className="glass-panel dark:glass-panel-dark border border-slate-200/40 dark:border-slate-800/40 p-5 rounded-apple-lg shadow-premium flex flex-col gap-4">
              
              {/* Stepper Progress Bar */}
              <div>
                <div className="flex justify-between items-center text-[9px] font-black uppercase text-slate-450 dark:text-slate-500 mb-1 ml-0.5">
                  <span>Planning Progress</span>
                  <span>{Math.round((currentStep / 6) * 100)}%</span>
                </div>
                <div className="w-full h-1 bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-sky-500 rounded-full transition-all duration-500" 
                    style={{ width: `${(currentStep / 6) * 100}%` }}
                  />
                </div>
              </div>

              <span className="text-[10px] font-black text-slate-455 dark:text-slate-550 uppercase tracking-widest block border-b border-slate-200/30 pb-2.5 mt-1">
                Expedition Summary
              </span>

              {/* Destination Image Preview (if loaded) */}
              {prefillData && prefillData.image_url && (
                <div className="h-28 w-full rounded-apple overflow-hidden shrink-0 relative shadow-sm">
                  <img src={prefillData.image_url} alt={prefillData.destination_name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-955/70 to-transparent"></div>
                  <div className="absolute bottom-3 left-3 flex flex-col">
                    <span className="text-white font-extrabold text-sm leading-tight">{prefillData.destination_name}</span>
                    <span className="text-slate-200 font-light text-[9px] leading-none mt-0.5">{prefillData.state}, {prefillData.country}</span>
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-4 text-xs font-sans">
                <div className="flex justify-between items-start">
                  <span className="text-slate-400 font-light">Target Sights</span>
                  <strong className="text-slate-800 dark:text-slate-100 font-extrabold max-w-[150px] text-right truncate">
                    {destination || 'Search target...'}
                  </strong>
                </div>

                <div className="flex justify-between items-start">
                  <span className="text-slate-400 font-light">Expedition Name</span>
                  <strong className="text-slate-800 dark:text-slate-100 font-bold max-w-[150px] text-right truncate">
                    {tripName || 'Untitled Trip'}
                  </strong>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-light">Dates Range</span>
                  <strong className="text-slate-800 dark:text-slate-100 font-bold text-right">
                    {startDate ? `${startDate.split('-')[1]}/${startDate.split('-')[2]}` : '--'} to {endDate ? `${endDate.split('-')[1]}/${endDate.split('-')[2]}` : '--'}
                  </strong>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-light">Duration Slices</span>
                  <span className="px-2.5 py-0.5 bg-sky-500/10 text-sky-600 dark:text-sky-400 rounded-apple text-[10px] font-black">
                    {durationDays} Days
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-light">Group Style</span>
                  <strong className="text-slate-800 dark:text-slate-100 font-bold text-right">
                    {travelGroup} ({membersList.length})
                  </strong>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-light">Financial scale</span>
                  <strong className="text-slate-900 dark:text-sky-400 text-sm font-black text-right">
                    {currencySymbol}{manualBudget.toLocaleString()}
                  </strong>
                </div>

                {prefillData && (
                  <>
                    <div className="h-px bg-slate-100 dark:bg-slate-800/40 my-1"></div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 font-light">Best Season</span>
                      <strong className="text-slate-700 dark:text-slate-350 text-right">{prefillData.best_season}</strong>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 font-light">Hotels Count</span>
                      <strong className="text-slate-700 dark:text-slate-350 text-right">{prefillData.hotels?.length || 0} Places</strong>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 font-light">Attractions Count</span>
                      <strong className="text-slate-700 dark:text-slate-350 text-right">{prefillData.attractions?.length || 0} Sights</strong>
                    </div>
                  </>
                )}
              </div>

              {/* Itinerary Preview section */}
              {prefillData && (
                <div className="flex flex-col gap-2 mt-2 pt-3 border-t border-slate-100 dark:border-slate-800/40">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">
                    🔍 Itinerary Preview
                  </span>
                  
                  <div className="flex flex-col gap-2">
                    {/* Sights */}
                    <div>
                      <span className="text-[9px] uppercase font-bold text-slate-400 block mb-1">Top Attractions Sights</span>
                      <div className="flex flex-wrap gap-1">
                        {prefillData.attractions?.slice(0, 3).map((a: any) => (
                          <span key={a.id} className="px-1.5 py-0.5 bg-slate-100 dark:bg-slate-900 text-slate-655 dark:text-slate-350 text-[9px] rounded font-semibold truncate max-w-[120px]">
                            {a.name}
                          </span>
                        ))}
                      </div>
                    </div>
                    {/* Hotels */}
                    <div>
                      <span className="text-[9px] uppercase font-bold text-slate-400 block mb-1">Recommended Hotels</span>
                      <div className="flex flex-col gap-1 text-[10px]">
                        {prefillData.hotels?.slice(0, 2).map((h: any) => (
                          <div key={h.id} className="flex justify-between text-slate-655 dark:text-slate-350">
                            <span className="truncate max-w-[180px] font-light">🏨 {h.name}</span>
                            <span className="font-extrabold text-[9px]">⭐ {h.rating}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

      </div>

      {/* Unsaved Changes Confirmation warning dialog Modal */}
      <AnimatePresence>
        {showCancelModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm px-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass-panel dark:glass-panel-dark max-w-sm w-full p-6 border border-slate-200/50 dark:border-slate-800/60 rounded-apple-lg shadow-premium flex flex-col gap-4 text-center items-center"
            >
              <div className="w-12 h-12 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center border border-rose-500/20">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-850 dark:text-white text-base">Discard Unsaved Changes?</h4>
                <p className="text-xs text-slate-450 dark:text-slate-400 leading-relaxed font-light mt-1.5">
                  You are currently editing a travel expedition schedule. Leaving now will discard all selected wizard details.
                </p>
              </div>
              <div className="flex gap-3 w-full mt-2">
                <button
                  onClick={() => setShowCancelModal(false)}
                  className="flex-grow py-2 rounded-apple border border-slate-200 dark:border-slate-800 text-slate-655 dark:text-slate-350 text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-900"
                >
                  Continue Editing
                </button>
                <button
                  onClick={() => {
                    setShowCancelModal(false);
                    setIsDirty(false);
                    navigate('/dashboard');
                  }}
                  className="flex-grow py-2 rounded-apple bg-rose-500 hover:bg-rose-650 text-white text-xs font-bold"
                >
                  Discard Changes
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Planner;
