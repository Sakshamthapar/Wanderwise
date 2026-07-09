import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import {
  Compass,
  Calendar,
  Heart,
  LogOut,
  Bell,
  Search,
  Sparkles,
  TrendingUp,
  Award,
  Globe,
  Loader2,
  AlertCircle,
  Check,
  Copy,
  Plus,
  Clock,
  Trash2,
  Archive,
  Edit3,
  Eye,
  X,
  Star,
  ArrowRight,
  Info,
  PlusCircle,
  Hotel
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  dashboardService,
  DashboardStats,
  TravelNotification
} from '../services/dashboardService';
import { plannerService, TripPlan } from '../services/plannerService';
import { wishlistService, WishlistOut } from '../services/wishlistService';

// 1. Loading Skeleton Screen with Pulse Animation
const DashboardSkeleton: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex animate-pulse transition-colors duration-300">
      {/* Sidebar Placeholder */}
      <aside className="w-64 border-r border-slate-200/40 dark:border-slate-800/40 bg-white/60 dark:bg-slate-950/60 hidden md:flex flex-col justify-between p-6 h-screen sticky top-0">
        <div className="flex flex-col gap-8">
          <div className="h-6 w-32 bg-slate-200 dark:bg-slate-800 rounded-apple"></div>
          <div className="flex flex-col gap-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-11 w-full bg-slate-200 dark:bg-slate-800 rounded-apple"></div>
            ))}
          </div>
        </div>
        <div className="h-11 w-28 bg-slate-200 dark:bg-slate-800 rounded-apple"></div>
      </aside>

      {/* Main Content Placeholder */}
      <main className="flex-grow p-6 md:p-10 max-w-5xl mx-auto w-full flex flex-col gap-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-slate-200/40 dark:border-slate-800/40">
          <div className="flex flex-col gap-2 w-full md:w-auto">
            <div className="h-3 w-28 bg-slate-200 dark:bg-slate-800 rounded-apple"></div>
            <div className="h-8 w-64 bg-slate-200 dark:bg-slate-800 rounded-apple"></div>
          </div>
          <div className="h-10 w-full md:w-60 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-20 bg-slate-200 dark:bg-slate-800 rounded-apple"></div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-8 flex flex-col gap-4">
            <div className="h-4 w-32 bg-slate-200 dark:bg-slate-800 rounded-apple"></div>
            <div className="h-56 bg-slate-200 dark:bg-slate-800 rounded-apple-lg"></div>
          </div>
          <div className="md:col-span-4 flex flex-col gap-6">
            <div className="h-28 bg-slate-200 dark:bg-slate-800 rounded-apple-lg"></div>
            <div className="h-44 bg-slate-200 dark:bg-slate-800 rounded-apple-lg"></div>
          </div>
        </div>
      </main>
    </div>
  );
};

export const DashboardPortal: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Selected view tab: 'overview' | 'trips' | 'dna' | 'notifications'
  const [activeTab, setActiveTab] = useState<'overview' | 'trips' | 'dna' | 'notifications'>('overview');

  // Sub-tabs for the My Trips page
  const [tripsSubTab, setTripsSubTab] = useState<'upcoming' | 'draft' | 'completed' | 'cancelled' | 'archived'>('upcoming');

  // Dashboard & Trips State
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [trips, setTrips] = useState<TripPlan[]>([]);
  const [notifications, setNotifications] = useState<TravelNotification[]>([]);
  const [editDna, setEditDna] = useState<Partial<any>>({});
  const [wishlist, setWishlist] = useState<WishlistOut[]>([]);

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSavingDna, setIsSavingDna] = useState<boolean>(false);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  // Quick Action Modal states
  const [editingTrip, setEditingTrip] = useState<TripPlan | null>(null);
  const [detailsTrip, setDetailsTrip] = useState<TripPlan | null>(null);
  const [deletingTripId, setDeletingTripId] = useState<number | null>(null);
  
  // Modal Editing input states
  const [editTripName, setEditTripName] = useState('');
  const [editDestName, setEditDestName] = useState('');
  const [editCountry, setEditCountry] = useState('');
  const [editStartDate, setEditStartDate] = useState('');
  const [editEndDate, setEditEndDate] = useState('');
  const [editBudget, setEditBudget] = useState(0);
  const [editCurrency, setEditCurrency] = useState('INR');
  const [editStatus, setEditStatus] = useState('Planned');
  const [editTravelType, setEditTravelType] = useState('Solo');

  // Scheduler & Itinerary Details States
  const [detailsTab, setDetailsTab] = useState<'overview' | 'itinerary' | 'hotel' | 'wishlist'>('itinerary');
  const [activeItineraryDay, setActiveItineraryDay] = useState<number>(1);
  const [editingItineraryItem, setEditingItineraryItem] = useState<any | null>(null);
  const [showAddActivityModal, setShowAddActivityModal] = useState<boolean>(false);
  
  const [newActivityDay, setNewActivityDay] = useState<number>(1);
  const [newActivityTimeSlot, setNewActivityTimeSlot] = useState<string>('Morning');
  const [newActivityTitle, setNewActivityTitle] = useState<string>('');
  const [newActivityLocation, setNewActivityLocation] = useState<string>('');
  const [newActivityDuration, setNewActivityDuration] = useState<string>('');
  const [newActivityNotes, setNewActivityNotes] = useState<string>('');

  const [editActivityTitle, setEditActivityTitle] = useState<string>('');
  const [editActivityLocation, setEditActivityLocation] = useState<string>('');
  const [editActivityDuration, setEditActivityDuration] = useState<string>('');
  const [editActivityNotes, setEditActivityNotes] = useState<string>('');
  const [editActivityDay, setEditActivityDay] = useState<number>(1);
  const [editActivityTimeSlot, setEditActivityTimeSlot] = useState<string>('Morning');

  // Alert/Toast states
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Sync / Fetch dashboard metrics
  const fetchDashboardData = async () => {
    try {
      setIsLoading(true);
      setErrorMsg(null);
      
      const [statsData, tripsData, dnaData, notifsData, wishlistData] = await Promise.all([
        dashboardService.getStats(),
        plannerService.getHistory(),
        dashboardService.getTravelDNA(),
        dashboardService.getNotifications(),
        wishlistService.getWishlist()
      ]);

      setStats(statsData);
      setTrips(tripsData);
      setEditDna(dnaData);
      setNotifications(notifsData);
      setWishlist(wishlistData);

      // Keep open itinerary detail modal in sync with refreshed data
      if (detailsTrip) {
        const freshDetails = tripsData.find((t: any) => t.id === detailsTrip.id);
        if (freshDetails) {
          setDetailsTrip(freshDetails);
        }
      }
    } catch (err) {
      console.error('Failed to sync travel dashboard data:', err);
      setErrorMsg('We are having trouble connecting to the synchronization servers.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const path = window.location.pathname;
    if (path === '/saved-trips') {
      setActiveTab('trips');
    } else if (path === '/settings') {
      setActiveTab('dna');
    } else {
      setActiveTab('overview');
    }
  }, []);

  useEffect(() => {
    if (user) {
      fetchDashboardData();
    }
  }, [user]);

  useEffect(() => {
    if (location.state && location.state.openTripId && trips.length > 0) {
      const match = trips.find((t: any) => t.id === location.state.openTripId);
      if (match) {
        setDetailsTrip(match);
        setDetailsTab('itinerary');
      }
    }
  }, [location.state, trips]);

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleSaveEditActivity = async (itemId: number) => {
    try {
      await plannerService.updateItineraryItem(itemId, {
        activity: editActivityTitle,
        location: editActivityLocation,
        duration: editActivityDuration,
        notes: editActivityNotes,
        day_number: editActivityDay,
        time_slot: editActivityTimeSlot
      });
      setEditingItineraryItem(null);
      triggerToast("Activity updated successfully!");
      await fetchDashboardData();
    } catch (err) {
      console.error("Failed to update activity:", err);
      triggerToast("Failed to update activity.");
    }
  };

  const handleDeleteActivity = async (itemId: number) => {
    if (!window.confirm("Are you sure you want to delete this activity?")) return;
    try {
      await plannerService.deleteItineraryItem(itemId);
      triggerToast("Activity removed from schedule.");
      await fetchDashboardData();
    } catch (err) {
      console.error("Failed to delete activity:", err);
      triggerToast("Failed to delete activity.");
    }
  };

  const handleAddCustomActivity = async () => {
    if (!detailsTrip || !newActivityTitle.trim()) return;
    try {
      await plannerService.addItineraryItem(detailsTrip.id, {
        day_number: newActivityDay,
        time_slot: newActivityTimeSlot,
        activity: newActivityTitle,
        location: newActivityLocation,
        duration: newActivityDuration,
        notes: newActivityNotes
      });
      setShowAddActivityModal(false);
      setNewActivityTitle('');
      setNewActivityLocation('');
      setNewActivityDuration('');
      setNewActivityNotes('');
      triggerToast("Custom activity added successfully!");
      await fetchDashboardData();
    } catch (err) {
      console.error("Failed to add activity:", err);
      triggerToast("Failed to add activity.");
    }
  };

  const handleAddWishlistToItinerary = async (attr: any) => {
    if (!detailsTrip) return;
    try {
      await plannerService.addItineraryItem(detailsTrip.id, {
        day_number: activeItineraryDay,
        time_slot: "Morning",
        activity: `Visit ${attr.name}`,
        location: attr.name,
        duration: attr.duration,
        notes: attr.description || `Explore ${attr.name}.`
      });
      triggerToast(`Added ${attr.name} to Day ${activeItineraryDay} schedule!`);
      await fetchDashboardData();
    } catch (err) {
      console.error("Failed to add wishlist item:", err);
      triggerToast("Failed to add attraction.");
    }
  };

  const handleSaveDNA = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsSavingDna(true);
      setSaveSuccess(false);
      const updated = await dashboardService.updateTravelDNA(editDna);
      setEditDna(updated);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
      triggerToast('Travel DNA updated successfully!');
    } catch (err) {
      console.error('Failed to save traveler DNA config:', err);
      triggerToast('Failed to save Travel DNA.');
    } finally {
      setIsSavingDna(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // TRIP ACTIONS: Duplicate, Delete, Status Patch, Edit Modal
  const handleDuplicateTrip = async (id: number) => {
    try {
      await plannerService.duplicateTrip(id);
      triggerToast('Trip duplicated successfully!');
      fetchDashboardData();
    } catch (err) {
      console.error('Failed to duplicate trip:', err);
      triggerToast('Failed to duplicate trip.');
    }
  };

  const handleDeleteTripConfirm = (id: number) => {
    setDeletingTripId(id);
  };

  const handleDeleteTripExecute = async () => {
    if (!deletingTripId) return;
    try {
      await plannerService.deleteTrip(deletingTripId);
      triggerToast('Trip plan permanently deleted.');
      setDeletingTripId(null);
      fetchDashboardData();
    } catch (err) {
      console.error('Failed to delete trip:', err);
      triggerToast('Failed to delete trip.');
    }
  };

  const handleArchiveTrip = async (id: number, currentStatus: string) => {
    try {
      const nextStatus = currentStatus === 'Archived' ? 'Planned' : 'Archived';
      await plannerService.patchStatus(id, nextStatus);
      triggerToast(nextStatus === 'Archived' ? 'Trip moved to Archive.' : 'Trip restored from Archive.');
      fetchDashboardData();
    } catch (err) {
      console.error('Failed to toggle archive status:', err);
      triggerToast('Failed to update trip archive.');
    }
  };

  const openEditModal = (trip: TripPlan) => {
    setEditingTrip(trip);
    setEditTripName(trip.trip_name);
    setEditDestName(trip.destination_name);
    setEditCountry(trip.country);
    setEditStartDate(trip.start_date);
    setEditEndDate(trip.end_date);
    setEditBudget(trip.budget);
    setEditCurrency(trip.currency);
    setEditStatus(trip.status);
    setEditTravelType(trip.travel_type);
  };

  const saveEditTripExecute = async () => {
    if (!editingTrip) return;
    if (!editTripName.trim() || !editDestName.trim()) {
      triggerToast('Name and destination cannot be blank.');
      return;
    }
    if (new Date(editEndDate) < new Date(editStartDate)) {
      triggerToast('Return date cannot precede departure date.');
      return;
    }
    try {
      await plannerService.updateTrip(editingTrip.id, {
        trip_name: editTripName,
        destination_name: editDestName,
        country: editCountry,
        start_date: editStartDate,
        end_date: editEndDate,
        budget: editBudget,
        currency: editCurrency,
        status: editStatus,
        travel_type: editTravelType
      });
      setEditingTrip(null);
      triggerToast('Trip settings updated.');
      fetchDashboardData();
    } catch (err) {
      console.error('Failed to update trip:', err);
      triggerToast('Failed to save edits.');
    }
  };

  // Find closest upcoming trip countdown
  const upcomingTrip = trips
    .filter((t) => (t.status === 'Upcoming' || t.status === 'Planned' || t.status === 'Ongoing') && t.countdown_days >= 0)
    .sort((a, b) => a.countdown_days - b.countdown_days)[0];

  // Dynamic filter sets for trips list
  const upcomingPlans = trips.filter((t) => (t.status === 'Upcoming' || t.status === 'Planned' || t.status === 'Ongoing'));
  const draftPlans = trips.filter((t) => t.status === 'Draft');
  const completedPlans = trips.filter((t) => t.status === 'Completed');
  const cancelledPlans = trips.filter((t) => t.status === 'Cancelled');
  const archivedPlans = trips.filter((t) => t.status === 'Archived');

  const filteredTrips = () => {
    switch (tripsSubTab) {
      case 'upcoming': return upcomingPlans;
      case 'draft': return draftPlans;
      case 'completed': return completedPlans;
      case 'cancelled': return cancelledPlans;
      case 'archived': return archivedPlans;
      default: return upcomingPlans;
    }
  };

  // Dynamic achievement badges based on user stats
  const getBadges = () => {
    const badgesList = [];
    if (trips.length > 0) {
      badgesList.push({
        title: 'First Trip Saved',
        desc: 'Scheduled initial route checklists.',
        icon: <Check className="w-4 h-4 text-emerald-500" />,
        bg: 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-100 dark:border-emerald-900/30'
      });
    }
    if (stats && stats.countries_explored >= 3) {
      badgesList.push({
        title: 'Globe Trotter',
        desc: 'Mapped out details of 3+ countries.',
        icon: <Globe className="w-4 h-4 text-sky-500" />,
        bg: 'bg-sky-50 dark:bg-sky-950/30 border-sky-100 dark:border-sky-900/30'
      });
    }
    if (stats && stats.ai_itineraries >= 5) {
      badgesList.push({
        title: 'AI Architect',
        desc: 'Generated 5+ custom schedules.',
        icon: <Sparkles className="w-4 h-4 text-purple-500" />,
        bg: 'bg-purple-50 dark:bg-purple-950/30 border-purple-100 dark:border-purple-900/30'
      });
    }
    return badgesList;
  };

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  // 2. Error Fallback Screen with Connection Retry Handler
  if (errorMsg) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-6 transition-colors duration-300">
        <div className="glass-panel dark:glass-panel-dark max-w-md w-full p-8 border border-slate-200/40 dark:border-slate-800/40 rounded-apple-lg shadow-premium text-center flex flex-col items-center gap-5">
          <div className="w-14 h-14 rounded-full bg-rose-50 dark:bg-rose-950/20 flex items-center justify-center text-rose-600 dark:text-rose-400 border border-rose-100/30">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-850 dark:text-white mb-2">Sync Connection Failed</h3>
            <p className="text-xs text-slate-450 dark:text-slate-400 leading-relaxed font-light mt-1.5">
              We encountered a sync problem connecting to the travel registry servers. Check your internet connection and try again.
            </p>
          </div>
          <button
            onClick={fetchDashboardData}
            className="premium-button-primary bg-sky-500 hover:bg-sky-600 w-full py-2.5 text-xs font-bold"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  const currentDateLabel = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 flex relative">
      
      {/* Dynamic Toast Alert popup */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-8 left-1/2 -translate-x-1/2 z-50 px-6 py-3 bg-slate-900/90 text-white text-xs font-bold rounded-full shadow-premium backdrop-blur-md border border-slate-700/30 flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-sky-400" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Left Sidebar Navigation */}
      <aside className="w-64 border-r border-slate-200/50 dark:border-slate-800/50 bg-white/65 dark:bg-slate-950/60 backdrop-blur-md hidden md:flex flex-col justify-between p-6 h-screen sticky top-0 z-20">
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-2.5 text-xl font-black text-slate-900 dark:text-white ml-2">
            <div className="p-1.5 bg-sky-500/10 rounded-apple text-sky-500">
              <Compass className="w-5 h-5 animate-spin-slow" />
            </div>
            <span>Travel Hub</span>
          </div>

          <nav className="flex flex-col gap-1.5">
            {[
              { id: 'overview', label: 'Command Center', icon: <Globe className="w-4 h-4" /> },
              { id: 'trips', label: 'My Planner Slices', icon: <Calendar className="w-4 h-4" /> },
              { id: 'dna', label: 'Travel DNA', icon: <Sparkles className="w-4 h-4" /> },
              { id: 'notifications', label: 'Notifications', icon: <Bell className="w-4 h-4" /> }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as any);
                  if (tab.id === 'trips') {
                    navigate('/saved-trips');
                  } else if (tab.id === 'dna') {
                    navigate('/settings');
                  } else {
                    navigate('/dashboard');
                  }
                }}
                className={`flex items-center gap-3.5 px-4 py-3.5 text-xs font-bold rounded-apple transition-all border ${
                  activeTab === tab.id
                    ? 'border-sky-500/15 bg-sky-50 dark:bg-sky-950/20 text-sky-555 dark:text-sky-400 font-extrabold shadow-sm'
                    : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100/50 dark:hover:bg-slate-900/50'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3.5 px-4 py-3.5 text-xs font-bold text-rose-600 rounded-apple hover:bg-rose-50 dark:hover:bg-rose-955/20 transition-all"
        >
          <LogOut className="w-4 h-4" />
          <span>Log Out</span>
        </button>
      </aside>

      {/* Main Content Viewport */}
      <main className="flex-grow min-h-screen flex flex-col p-6 md:p-10 max-w-5xl mx-auto w-full gap-8">
        
        {/* 4. Topbar Section */}
        <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200/40 dark:border-slate-800/40 pb-6">
          <div>
            <span className="text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest block mb-1">
              {currentDateLabel}
            </span>
            <h1 className="text-2xl md:text-3xl font-extrabold text-slate-850 dark:text-white leading-tight">
              Good Morning, {user?.username} 👋
            </h1>
            <p className="text-xs text-slate-455 dark:text-slate-400 font-light mt-0.5">
              Ready for your next expedition routes?
            </p>
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto">
            {/* Quick Search */}
            <div className="relative flex items-center bg-white dark:bg-slate-900 rounded-full px-4.5 py-2.5 border border-slate-200/50 dark:border-slate-800/50 shadow-premium w-full md:w-64">
              <Search className="w-3.5 h-3.5 text-slate-400 mr-2" />
              <input
                type="text"
                placeholder="Search destinations..."
                className="bg-transparent border-0 outline-none text-xs w-full text-slate-800 dark:text-slate-200 font-sans"
              />
            </div>
            
            {/* Notification Bell Badge */}
            <button
              onClick={() => setActiveTab('notifications')}
              className="p-3.5 rounded-full bg-white dark:bg-slate-900 hover:bg-slate-55 dark:hover:bg-slate-850 transition-colors relative flex items-center justify-center border border-slate-200/50 dark:border-slate-800/50 shadow-premium"
            >
              <Bell className="w-3.5 h-3.5 text-slate-555 dark:text-slate-455" />
              {notifications.length > 0 && (
                <span className="absolute top-2 right-2 w-2 h-2 bg-sky-500 rounded-full ring-2 ring-white dark:ring-slate-900"></span>
              )}
            </button>
          </div>
        </section>

        {/* View Switch Renderer */}
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col gap-8 w-full"
            >
              {/* Upcoming Trip Countdown Widget Banner */}
              {upcomingTrip ? (
                <div className="relative overflow-hidden glass-panel dark:glass-panel-dark border border-slate-200/40 dark:border-slate-800/40 p-6 md:p-8 rounded-apple-lg shadow-premium flex flex-col md:flex-row justify-between items-center gap-6 bg-gradient-to-r from-sky-500/5 via-sky-500/0 to-emerald-500/5">
                  <div className="absolute -top-24 -left-24 w-48 h-48 bg-sky-400/10 rounded-full blur-3xl pointer-events-none"></div>
                  <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none"></div>
                  
                  <div className="flex items-center gap-4 text-center md:text-left flex-col md:flex-row">
                    <div className="p-4 bg-sky-500/10 rounded-apple text-sky-500 flex items-center justify-center">
                      <Clock className="w-7 h-7" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-black text-sky-655 dark:text-sky-400 uppercase tracking-widest block">
                        Upcoming Adventure Countdown
                      </span>
                      <h3 className="text-xl font-extrabold text-slate-850 dark:text-white leading-tight">
                        {upcomingTrip.trip_name}
                      </h3>
                      <p className="text-xs text-slate-455 dark:text-slate-400 font-light flex items-center justify-center md:justify-start gap-2.5 mt-0.5">
                        <span>Target: <strong>{upcomingTrip.destination_name}</strong></span>
                        <span className="h-3 w-px bg-slate-200 dark:bg-slate-800"></span>
                        <span>Departure: <strong>{upcomingTrip.start_date}</strong></span>
                        <span className="h-3 w-px bg-slate-200 dark:bg-slate-800"></span>
                        <span>Weather: <strong>{upcomingTrip.weather}</strong></span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm border border-slate-200/30 dark:border-slate-800/30 py-3.5 px-6 rounded-apple shadow-sm">
                    <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-sky-400 to-emerald-500 leading-none">
                      {upcomingTrip.countdown_days}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 leading-tight">
                      Days<br />To Go
                    </span>
                  </div>
                </div>
              ) : (
                <div className="glass-panel dark:glass-panel-dark border border-slate-200/40 dark:border-slate-800/40 p-6 text-center text-xs italic text-slate-450 rounded-apple-lg">
                  No upcoming trip countdown. Start planning your next adventure!
                </div>
              )}

              {/* 5. Travel Statistics Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {[
                  { label: 'Trips Planned', val: stats?.trips_planned || 0, icon: <Compass className="w-4 h-4 text-sky-500" /> },
                  { label: 'Countries Planned', val: stats?.countries_explored || 0, icon: <Globe className="w-4 h-4 text-emerald-500" /> },
                  { label: 'Saved Places', val: stats?.saved_places || 0, icon: <Heart className="w-4 h-4 text-rose-500" /> },
                  { label: 'AI Itineraries', val: stats?.ai_itineraries || 0, icon: <Sparkles className="w-4 h-4 text-purple-500" /> },
                  { label: 'Travel Days', val: stats?.travel_days || 0, icon: <Calendar className="w-4 h-4 text-blue-500" /> },
                  { label: 'Budget Overview', val: stats?.budget_saved || '₹0', icon: <TrendingUp className="w-4 h-4 text-amber-500" /> }
                ].map((stat, idx) => (
                  <div key={idx} className="glass-panel dark:glass-panel-dark p-4 md:p-5 rounded-apple border border-slate-200/40 dark:border-slate-800/40 shadow-sm flex items-center gap-3.5 card-hover-effect">
                    <div className="p-2.5 bg-slate-55/60 dark:bg-slate-900 rounded-apple">{stat.icon}</div>
                    <div className="overflow-hidden">
                      <span className="block text-[9px] text-slate-400 font-bold uppercase tracking-wider truncate">{stat.label}</span>
                      <span className="text-base font-black text-slate-850 dark:text-slate-100 truncate block mt-0.5">{stat.val}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Main Content Layout Split */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                
                {/* Upcoming Trips List (Left Column) */}
                <div className="md:col-span-8 flex flex-col gap-4">
                  <div className="flex justify-between items-center px-1">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
                      Recent Slices
                    </span>
                    {trips.length > 0 && (
                      <button
                        onClick={() => setActiveTab('trips')}
                        className="text-sky-500 font-bold text-xs hover:underline"
                      >
                        See All
                      </button>
                    )}
                  </div>
                  
                  {trips.length > 0 ? (
                    <div className="flex flex-col gap-4">
                      {trips.slice(0, 3).map((trip) => (
                        <div key={trip.id} className="glass-panel dark:glass-panel-dark p-5 rounded-apple border border-slate-200/40 dark:border-slate-800/40 shadow-sm flex flex-col gap-4 card-hover-effect">
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-extrabold text-sm text-slate-850 dark:text-white flex items-center gap-2">
                                <span>{trip.trip_name}</span>
                                <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-500 text-[8px] font-bold uppercase rounded-apple">
                                  {trip.status}
                                </span>
                              </h4>
                              <span className="text-[11px] text-slate-400 block mt-0.5 font-light">Destination: {trip.destination_name} ({trip.country})</span>
                            </div>
                            
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => setDetailsTrip(trip)}
                                className="p-1.5 text-slate-450 hover:text-slate-700 dark:hover:text-slate-200 rounded-apple"
                                title="Open details"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => openEditModal(trip)}
                                className="p-1.5 text-slate-450 hover:text-slate-700 dark:hover:text-slate-200 rounded-apple"
                                title="Edit trip"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDuplicateTrip(trip.id)}
                                className="p-1.5 text-slate-450 hover:text-slate-700 dark:hover:text-slate-200 rounded-apple"
                                title="Duplicate trip"
                              >
                                <Copy className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleArchiveTrip(trip.id, trip.status)}
                                className="p-1.5 text-slate-450 hover:text-slate-700 dark:hover:text-slate-200 rounded-apple"
                                title="Archive trip"
                              >
                                <Archive className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteTripConfirm(trip.id)}
                                className="p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-apple"
                                title="Delete plan"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          <div className="flex justify-between items-center text-xs border-t border-slate-100 dark:border-slate-850/50 pt-3">
                            <span className="text-slate-400">Budget: <strong className="text-slate-700 dark:text-slate-350 font-semibold">{trip.currency} {trip.budget.toLocaleString()}</strong></span>
                            <span className="text-slate-400">Travel Group: <strong className="text-slate-700 dark:text-slate-350 font-semibold">{trip.travel_type}</strong></span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="glass-panel dark:glass-panel-dark p-8 rounded-apple-lg border border-slate-200/40 dark:border-slate-800/40 shadow-premium text-center flex flex-col items-center gap-4 py-12">
                      <div className="w-14 h-14 rounded-full bg-sky-50 dark:bg-sky-950/20 flex items-center justify-center text-sky-500 border border-sky-100/30">
                        <Compass className="w-6 h-6 animate-pulse" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-850 dark:text-white text-base">No Trip Plans Saved</h4>
                        <p className="text-xs text-slate-450 dark:text-slate-400 leading-relaxed font-light mt-1.5 px-4 max-w-sm">
                          Use the planner assistant co-pilot to compile your dream dates, travel teams, and budgets instantly.
                        </p>
                      </div>
                      <button
                        onClick={() => navigate('/planner')}
                        className="premium-button-primary bg-sky-500 hover:bg-sky-600 py-2.5 px-6 text-xs font-bold flex items-center gap-1.5 mt-2"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Launch Trip Planner</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Widgets Side Column */}
                <div className="md:col-span-4 flex flex-col gap-6 w-full">
                  {/* Quick Actions Card */}
                  <div className="glass-panel dark:glass-panel-dark p-5 rounded-apple-lg border border-slate-200/40 dark:border-slate-800/40 shadow-sm flex flex-col gap-4">
                    <span className="text-[10px] font-black text-slate-450 dark:text-slate-400 uppercase tracking-widest">
                      Quick Actions
                    </span>
                    <div className="flex flex-col gap-2">
                      <button
                        onClick={() => navigate('/planner')}
                        className="w-full py-2.5 rounded-apple bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-sm active:scale-[0.98]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Launch Trip Planner</span>
                      </button>
                      <button
                        onClick={() => navigate('/destinations')}
                        className="w-full py-2.5 rounded-apple border border-slate-200 dark:border-slate-850/50 hover:bg-slate-55 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-330 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors active:scale-[0.98]"
                      >
                        <Compass className="w-3.5 h-3.5" />
                        <span>Explore Destinations</span>
                      </button>
                      <button
                        onClick={() => navigate('/wishlist')}
                        className="w-full py-2.5 rounded-apple border border-slate-200 dark:border-slate-850/50 hover:bg-rose-50 dark:hover:bg-rose-955/10 text-rose-600 dark:text-rose-450 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors active:scale-[0.98]"
                      >
                        <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                        <span>My Wishlist</span>
                      </button>
                    </div>
                  </div>

                  {/* Saved Places / Wishlist Preview Widget */}
                  <div className="glass-panel dark:glass-panel-dark p-5 rounded-apple-lg border border-slate-200/40 dark:border-slate-800/40 shadow-sm flex flex-col gap-4">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-black text-slate-455 dark:text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                        <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                        <span>Saved Places ({wishlist.length})</span>
                      </span>
                      {wishlist.length > 0 && (
                        <Link
                          to="/wishlist"
                          className="text-[10px] font-bold text-sky-500 hover:underline flex items-center gap-0.5"
                        >
                          <span>View All</span>
                          <ArrowRight className="w-2.5 h-2.5" />
                        </Link>
                      )}
                    </div>

                    {wishlist.length > 0 ? (
                      <div className="flex flex-col gap-3">
                        {wishlist.slice(0, 3).map((item) => (
                          <Link
                            key={item.id}
                            to={`/destinations/${item.destination_id}`}
                            className="flex items-center gap-3 p-2 rounded-apple hover:bg-slate-50 dark:hover:bg-slate-900 border border-transparent hover:border-slate-100 dark:hover:border-slate-850 transition-all group"
                          >
                            <div className="w-10 h-10 rounded-apple overflow-hidden shrink-0">
                              <img
                                src={item.destination.image_url}
                                alt={item.destination.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                            <div className="overflow-hidden flex-grow text-left">
                              <span className="block text-xs font-bold text-slate-800 dark:text-slate-200 truncate leading-snug group-hover:text-sky-500 transition-colors">
                                {item.destination.title}
                              </span>
                              <span className="block text-[10px] text-slate-450 truncate leading-none mt-0.5">
                                {item.destination.location}
                              </span>
                            </div>
                            <div className="text-[10px] font-extrabold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-850 px-2 py-0.5 rounded flex items-center gap-0.5 shrink-0">
                              <Star className="w-3 h-3 fill-current text-amber-500" />
                              <span>{item.destination.rating}</span>
                            </div>
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <div className="py-4 text-center text-[11px] text-slate-400 italic font-light flex flex-col items-center gap-2">
                        <span>No saved destinations yet.</span>
                        <Link
                          to="/destinations"
                          className="text-[10px] font-bold text-sky-500 hover:underline"
                        >
                          Explore Destinations
                        </Link>
                      </div>
                    )}
                  </div>

                  {/* Travel DNA Profile preview widget */}
                  <div className="glass-panel dark:glass-panel-dark p-5 rounded-apple-lg border border-slate-200/40 dark:border-slate-800/40 shadow-sm flex flex-col gap-4">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-black text-slate-455 dark:text-slate-400 uppercase tracking-widest">
                        Travel DNA Profile
                      </span>
                      <button
                        onClick={() => setActiveTab('dna')}
                        className="text-[10px] font-bold text-sky-500 hover:underline"
                      >
                        Customize
                      </button>
                    </div>
                    
                    <div className="flex flex-col gap-3 text-xs">
                      <div className="flex flex-wrap gap-1.5">
                        {editDna.adventure && <span className="px-2 py-0.5 rounded bg-sky-500/10 text-sky-655 dark:text-sky-400 font-semibold text-[10px]">Adventure</span>}
                        {editDna.food && <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-650 dark:text-amber-450 font-semibold text-[10px]">Local Food</span>}
                        {editDna.nature && <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-650 dark:text-emerald-450 font-semibold text-[10px]">Nature</span>}
                        {editDna.photography && <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-650 dark:text-indigo-400 font-semibold text-[10px]">Photography</span>}
                        {editDna.luxury && <span className="px-2 py-0.5 rounded bg-purple-500/10 text-purple-650 dark:text-purple-400 font-semibold text-[10px]">Luxury</span>}
                      </div>
                      
                      <div className="h-px bg-slate-100 dark:bg-slate-900 my-0.5"></div>
                      
                      <div className="grid grid-cols-2 gap-2 text-[11px] font-light text-slate-500 dark:text-slate-400">
                        <div>Pace: <strong className="font-semibold text-slate-700 dark:text-slate-350">{editDna.pace_pref || 'Balanced'}</strong></div>
                        <div>Budget: <strong className="font-semibold text-slate-700 dark:text-slate-350">{editDna.budget_pref || 'Standard'}</strong></div>
                        <div>Climate: <strong className="font-semibold text-slate-700 dark:text-slate-350">{editDna.climate_pref || 'Tropical'}</strong></div>
                      </div>
                    </div>
                  </div>

                  {/* Achievement badges */}
                  {getBadges().length > 0 && (
                    <div className="glass-panel dark:glass-panel-dark p-5 rounded-apple-lg border border-slate-200/40 dark:border-slate-800/40 shadow-sm flex flex-col gap-4">
                      <span className="text-[10px] font-black text-slate-450 dark:text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-amber-500" />
                        <span>Achievements ({getBadges().length})</span>
                      </span>
                      
                      <div className="flex flex-col gap-3.5 text-xs leading-normal">
                        {getBadges().map((badge, i) => (
                          <div key={i} className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center border shadow-sm ${badge.bg}`}>
                              {badge.icon}
                            </div>
                            <div>
                              <strong className="text-slate-800 dark:text-slate-200 block font-semibold">{badge.title}</strong>
                              <span className="text-[10px] text-slate-400 font-light block mt-0.5">{badge.desc}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

              </div>
            </motion.div>
          )}

          {activeTab === 'trips' && (
            <motion.div
              key="trips"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              className="flex flex-col gap-8 w-full"
            >
              {/* Premium My Trips Sub-navigation tab menu header */}
              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-black text-slate-850 dark:text-white">My Trips Portfolio</h2>
                  <button
                    onClick={() => navigate('/planner')}
                    className="premium-button-primary bg-sky-500 hover:bg-sky-600 py-2 px-4 text-xs font-bold flex items-center gap-1.5 shadow-sm"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Plan New Trip</span>
                  </button>
                </div>

                <div className="flex gap-2 border-b border-slate-200/50 dark:border-slate-850/50 pb-0.5 overflow-x-auto">
                  {([
                    { id: 'upcoming', label: 'Upcoming', count: upcomingPlans.length },
                    { id: 'draft', label: 'Drafts', count: draftPlans.length },
                    { id: 'completed', label: 'Completed', count: completedPlans.length },
                    { id: 'cancelled', label: 'Cancelled', count: cancelledPlans.length },
                    { id: 'archived', label: 'Archived', count: archivedPlans.length }
                  ] as const).map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setTripsSubTab(t.id)}
                      className={`px-4 py-2 text-xs font-bold border-b-2 transition-all shrink-0 ${
                        tripsSubTab === t.id
                          ? 'border-sky-500 text-sky-500 font-extrabold'
                          : 'border-transparent text-slate-450 hover:text-slate-700 dark:hover:text-slate-300'
                      }`}
                    >
                      <span>{t.label}</span>
                      <span className="ml-1.5 px-1.5 py-0.5 text-[10px] bg-slate-100 dark:bg-slate-900 text-slate-500 rounded-full font-extrabold">
                        {t.count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Sub-tab view renderer */}
              <div className="flex flex-col gap-4">
                {filteredTrips().length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredTrips().map((trip) => (
                      <div key={trip.id} className="glass-panel dark:glass-panel-dark p-5 rounded-apple border border-slate-200/40 dark:border-slate-800/40 shadow-sm flex flex-col justify-between gap-4 card-hover-effect relative overflow-hidden">
                        
                        {/* Countdown indicator ribbon on top of card */}
                        {trip.status !== 'Archived' && trip.status !== 'Completed' && trip.status !== 'Cancelled' && (
                          <div className="absolute top-0 right-0 px-3 py-1 bg-sky-500/10 text-sky-555 dark:text-sky-400 text-[9px] font-black uppercase tracking-wider rounded-bl-apple">
                            {trip.countdown_days >= 0 ? `${trip.countdown_days} Days Left` : 'Started'}
                          </div>
                        )}

                        <div className="flex justify-between items-start pt-2">
                          <div className="flex-grow overflow-hidden">
                            <h4 className="font-extrabold text-sm text-slate-850 dark:text-white truncate leading-tight flex items-center gap-2 pr-2">
                              <span>{trip.trip_name}</span>
                            </h4>
                            <span className="text-[11px] text-slate-400 block mt-1 font-light">Destination: <strong>{trip.destination_name} ({trip.country})</strong></span>
                            <span className="text-[11px] text-slate-400 block font-light mt-0.5">Dates: {trip.start_date} to {trip.end_date}</span>
                            
                            <div className="flex items-center gap-1.5 mt-3">
                              <span className="px-2 py-0.5 rounded bg-sky-500/10 text-sky-655 dark:text-sky-400 text-[8px] font-bold uppercase tracking-wider">
                                {trip.travel_type}
                              </span>
                              <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-900 text-slate-500 text-[8px] font-bold uppercase tracking-wider">
                                {trip.status}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-1 shrink-0 ml-2">
                            <button
                              onClick={() => setDetailsTrip(trip)}
                              className="p-1 text-slate-450 hover:text-slate-700 dark:hover:text-slate-200 rounded-apple"
                              title="Open Details"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => openEditModal(trip)}
                              className="p-1 text-slate-450 hover:text-slate-700 dark:hover:text-slate-200 rounded-apple"
                              title="Edit Trip Settings"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDuplicateTrip(trip.id)}
                              className="p-1 text-slate-450 hover:text-slate-700 dark:hover:text-slate-200 rounded-apple"
                              title="Duplicate Trip"
                            >
                              <Copy className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleArchiveTrip(trip.id, trip.status)}
                              className="p-1 text-slate-450 hover:text-slate-700 dark:hover:text-slate-200 rounded-apple"
                              title={trip.status === 'Archived' ? 'Restore Trip' : 'Archive Trip'}
                            >
                              <Archive className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteTripConfirm(trip.id)}
                              className="p-1 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-955/20 rounded-apple"
                              title="Delete Plan"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="flex justify-between items-center text-xs pt-3 border-t border-slate-100 dark:border-slate-850/50">
                          <span className="text-slate-400">Budget: <strong className="text-slate-700 dark:text-slate-350 font-semibold">{trip.currency} {trip.budget.toLocaleString()}</strong></span>
                          <span className="text-[10px] text-slate-455 font-bold uppercase tracking-wider">
                            {trip.duration} Days
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="glass-panel dark:glass-panel-dark p-8 rounded-apple-lg border border-slate-200/40 dark:border-slate-800/40 shadow-sm text-center py-12 flex flex-col items-center gap-3">
                    <Calendar className="w-8 h-8 text-slate-350 dark:text-slate-700 animate-pulse" />
                    <p className="text-xs text-slate-450 italic">No schedules in this section.</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'dna' && (
            <motion.div
              key="dna"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              className="glass-panel dark:glass-panel-dark p-6 md:p-8 rounded-apple-lg border border-slate-200/40 dark:border-slate-800/40 shadow-premium"
            >
              <div className="flex items-center gap-2.5 text-sky-500 mb-6">
                <Sparkles className="w-5 h-5 animate-pulse" />
                <h3 className="font-black text-lg">My Travel DNA Profile</h3>
              </div>

              {saveSuccess && (
                <div className="px-4 py-3 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 rounded-apple text-xs text-emerald-600 dark:text-emerald-400 mb-6 font-semibold flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  <span>Travel DNA profile updated successfully!</span>
                </div>
              )}

              <form onSubmit={handleSaveDNA} className="flex flex-col gap-6 text-sm">
                {/* Preference toggles */}
                <div>
                  <span className="block text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-3.5 ml-1">
                    Activity Preference DNA
                  </span>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { key: 'adventure', label: 'Adventure Sports' },
                      { key: 'luxury', label: 'Luxury Retreats' },
                      { key: 'food', label: 'Local Food Sights' },
                      { key: 'nature', label: 'Nature Parks' },
                      { key: 'history', label: 'Historical Sites' },
                      { key: 'nightlife', label: 'Nightlife Clubs' },
                      { key: 'shopping', label: 'Craft Shopping' },
                      { key: 'photography', label: 'Scenic Photo Sights' }
                    ].map((pref) => (
                      <label
                        key={pref.key}
                        className={`flex items-center gap-2.5 p-3 rounded-apple border transition-all cursor-pointer select-none ${
                          (editDna as any)[pref.key]
                            ? 'border-sky-500 bg-sky-50/50 dark:bg-sky-950/20 text-sky-555 dark:text-sky-400 font-bold shadow-sm'
                            : 'border-slate-200/50 dark:border-slate-800/50 text-slate-655 dark:text-slate-450 hover:bg-slate-50 dark:hover:bg-slate-900/50'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={!!(editDna as any)[pref.key]}
                          onChange={(e) =>
                            setEditDna((prev) => ({ ...prev, [pref.key]: e.target.checked }))
                          }
                          className="hidden"
                        />
                        <span className="text-xs">{pref.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Selectors */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-2">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-wider text-slate-455 dark:text-slate-400 mb-2 ml-1">
                      Budget Scale Preference
                    </label>
                    <select
                      value={editDna.budget_pref || 'Standard'}
                      onChange={(e) => setEditDna((prev) => ({ ...prev, budget_pref: e.target.value }))}
                      className="w-full px-3.5 py-3 rounded-apple border border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-350 outline-none focus:border-sky-500"
                    >
                      <option value="Budget">Budget Friendly (under $50/day)</option>
                      <option value="Standard">Standard Tier (under $100/day)</option>
                      <option value="Luxury">Luxury Elite ($300+/day)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-wider text-slate-455 dark:text-slate-400 mb-2 ml-1">
                      Travel Pace Range
                    </label>
                    <select
                      value={editDna.pace_pref || 'Balanced'}
                      onChange={(e) => setEditDna((prev) => ({ ...prev, pace_pref: e.target.value }))}
                      className="w-full px-3.5 py-3 rounded-apple border border-slate-200 dark:border-slate-855 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-350 outline-none focus:border-sky-500"
                    >
                      <option value="Relaxed">Relaxed (1-2 sights/day)</option>
                      <option value="Balanced">Balanced (3-4 sights/day)</option>
                      <option value="Intense">Intense (5+ sights/day)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-wider text-slate-455 dark:text-slate-400 mb-2 ml-1">
                      Target Climate Zone
                    </label>
                    <select
                      value={editDna.climate_pref || 'Tropical'}
                      onChange={(e) => setEditDna((prev) => ({ ...prev, climate_pref: e.target.value }))}
                      className="w-full px-3.5 py-3 rounded-apple border border-slate-200 dark:border-slate-855 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-350 outline-none focus:border-sky-500"
                    >
                      <option value="Tropical">Tropical Sunny</option>
                      <option value="Temperate">Temperate Mild</option>
                      <option value="Crisp Cold">Crisp Cold Peaks</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSavingDna}
                  className="premium-button-primary bg-sky-500 hover:bg-sky-650 py-3.5 mt-2 self-end px-8 text-xs font-bold shadow-sm"
                >
                  {isSavingDna ? (
                    <div className="flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Saving Preferences...</span>
                    </div>
                  ) : (
                    <span>Save Travel DNA</span>
                  )}
                </button>
              </form>
            </motion.div>
          )}

          {activeTab === 'notifications' && (
            <motion.div
              key="notifications"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              className="flex flex-col gap-4 w-full"
            >
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-2">
                Travel Alerts & Notifications
              </span>
              
              {notifications.length > 0 ? (
                <div className="flex flex-col gap-3">
                  {notifications.map((notif) => (
                    <div key={notif.id} className="glass-panel dark:glass-panel-dark p-4.5 rounded-apple border border-slate-200/40 dark:border-slate-800/40 shadow-sm flex gap-3.5 items-start card-hover-effect">
                      <div className="p-2.5 bg-sky-50 dark:bg-sky-950/20 text-sky-500 rounded-apple mt-0.5">
                        <AlertCircle className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-extrabold text-xs text-slate-855 dark:text-white leading-tight">{notif.title}</h4>
                          <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-900 text-slate-455 text-[8px] font-bold uppercase tracking-wider">
                            {notif.category}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 font-light mt-1.5 leading-relaxed">
                          {notif.message}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="glass-panel dark:glass-panel-dark p-8 rounded-apple-lg border border-slate-200/40 dark:border-slate-800/40 shadow-sm text-center py-12 flex flex-col items-center gap-3">
                  <Bell className="w-8 h-8 text-slate-350 dark:text-slate-700" />
                  <p className="text-xs text-slate-450 italic">No alert items found at this time.</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* EDIT MODAL DIALOG */}
      <AnimatePresence>
        {editingTrip && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm px-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass-panel dark:glass-panel-dark max-w-lg w-full p-6 border border-slate-200/50 dark:border-slate-800/60 rounded-apple-lg shadow-premium flex flex-col gap-4 relative max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setEditingTrip(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-655"
              >
                <X className="w-4 h-4" />
              </button>

              <h3 className="font-extrabold text-slate-850 dark:text-white text-base border-b pb-2 mb-2 flex items-center gap-2">
                <Edit3 className="w-4 h-4 text-sky-500" />
                <span>Edit Trip Parameters</span>
              </h3>

              <div className="flex flex-col gap-3.5 text-xs">
                <div>
                  <label className="block text-[9px] font-black uppercase text-slate-400 mb-1">Trip Name</label>
                  <input
                    type="text"
                    value={editTripName}
                    onChange={(e) => setEditTripName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded text-slate-800 dark:text-slate-100 outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[9px] font-black uppercase text-slate-400 mb-1">Destination</label>
                    <input
                      type="text"
                      value={editDestName}
                      onChange={(e) => setEditDestName(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded text-slate-800 dark:text-slate-100 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-black uppercase text-slate-400 mb-1">Country</label>
                    <input
                      type="text"
                      value={editCountry}
                      onChange={(e) => setEditCountry(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded text-slate-800 dark:text-slate-100 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[9px] font-black uppercase text-slate-400 mb-1">Start Date</label>
                    <input
                      type="date"
                      value={editStartDate}
                      onChange={(e) => setEditStartDate(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded text-slate-800 dark:text-slate-100 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-black uppercase text-slate-400 mb-1">End Date</label>
                    <input
                      type="date"
                      value={editEndDate}
                      onChange={(e) => setEditEndDate(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded text-slate-800 dark:text-slate-100 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[9px] font-black uppercase text-slate-400 mb-1">Budget</label>
                    <input
                      type="number"
                      value={editBudget}
                      onChange={(e) => setEditBudget(parseFloat(e.target.value) || 0)}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded text-slate-800 dark:text-slate-100 outline-none font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-black uppercase text-slate-400 mb-1">Currency</label>
                    <select
                      value={editCurrency}
                      onChange={(e) => setEditCurrency(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded text-slate-800 dark:text-slate-100 outline-none"
                    >
                      <option value="INR">INR (₹)</option>
                      <option value="USD">USD ($)</option>
                      <option value="EUR">EUR (€)</option>
                      <option value="GBP">GBP (£)</option>
                      <option value="JPY">JPY (¥)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[9px] font-black uppercase text-slate-400 mb-1">Status</label>
                    <select
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded text-slate-800 dark:text-slate-100 outline-none"
                    >
                      <option value="Draft">Draft</option>
                      <option value="Planned">Planned</option>
                      <option value="Upcoming">Upcoming</option>
                      <option value="Ongoing">Ongoing</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                      <option value="Archived">Archived</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[9px] font-black uppercase text-slate-400 mb-1">Traveler Group type</label>
                  <select
                    value={editTravelType}
                    onChange={(e) => setEditTravelType(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded text-slate-800 dark:text-slate-100 outline-none"
                  >
                    <option value="Solo">Solo</option>
                    <option value="Couple">Couple</option>
                    <option value="Family">Family</option>
                    <option value="Friends">Friends</option>
                    <option value="Business">Business</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-3 justify-end mt-4">
                <button
                  onClick={() => setEditingTrip(null)}
                  className="px-4 py-2 border border-slate-200 dark:border-slate-800 text-slate-655 dark:text-slate-350 rounded text-xs font-bold hover:bg-slate-55"
                >
                  Cancel
                </button>
                <button
                  onClick={saveEditTripExecute}
                  className="px-4 py-2 bg-sky-500 hover:bg-sky-655 text-white rounded text-xs font-bold shadow-sm"
                >
                  Save Changes
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* OPEN DETAILS MODAL */}
      <AnimatePresence>
        {detailsTrip && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm px-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass-panel dark:glass-panel-dark max-w-4xl w-full p-6 border border-slate-200/50 dark:border-slate-800/60 rounded-apple-lg shadow-premium flex flex-col gap-4 relative max-h-[90vh] overflow-y-auto text-xs"
            >
              {/* Close Button */}
              <button
                onClick={() => {
                  setDetailsTrip(null);
                  setEditingItineraryItem(null);
                  setShowAddActivityModal(false);
                }}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-655"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Title Header */}
              <div className="flex items-center gap-3 border-b pb-3 mb-1">
                <div className="p-3 bg-sky-500/10 text-sky-500 rounded-apple">
                  <Compass className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-slate-850 dark:text-white leading-tight">
                    {detailsTrip.trip_name}
                  </h3>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                    {detailsTrip.destination_name} ({detailsTrip.country})
                  </span>
                </div>
              </div>

              {/* Tabs for details */}
              <div className="flex gap-2 border-b pb-2 mb-2 overflow-x-auto">
                {[
                  { id: 'itinerary', label: 'Daily Itinerary', icon: <Calendar className="w-3.5 h-3.5" /> },
                  { id: 'hotel', label: 'Hotel Booking', icon: <Hotel className="w-3.5 h-3.5" /> },
                  { id: 'overview', label: 'Trip Overview', icon: <Info className="w-3.5 h-3.5" /> },
                  { id: 'wishlist', label: 'Explore & Add Sights', icon: <PlusCircle className="w-3.5 h-3.5" /> }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setDetailsTab(tab.id as any)}
                    className={`flex items-center gap-1.5 px-4.5 py-2 rounded-full text-[10px] font-extrabold uppercase transition-all shrink-0 ${
                      detailsTab === tab.id
                        ? 'bg-sky-500 text-white shadow-sm'
                        : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>

              {/* Tab Content Render */}
              {detailsTab === 'overview' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded border border-slate-200/20">
                    <span className="block text-[8px] uppercase tracking-wider font-black text-slate-400 mb-1.5">Schedule Details</span>
                    <div>Departure: <strong>{detailsTrip.start_date}</strong></div>
                    <div>Return: <strong>{detailsTrip.end_date}</strong></div>
                    <div>Duration: <strong>{detailsTrip.duration} Days</strong></div>
                    <div className="mt-1">Countdown: <span className="px-2 py-0.5 bg-sky-500/10 text-sky-600 dark:text-sky-400 rounded-full font-bold">{detailsTrip.countdown_days} Days Left</span></div>
                  </div>

                  <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded border border-slate-200/20">
                    <span className="block text-[8px] uppercase tracking-wider font-black text-slate-400 mb-1.5">Financial & Group</span>
                    <div>Budget Allocated: <strong className="text-slate-800 dark:text-slate-100 font-black">{detailsTrip.currency} {detailsTrip.budget.toLocaleString()}</strong></div>
                    <div>Travel Group: <strong>{detailsTrip.travel_type}</strong></div>
                    <div>Trip Status: <strong className="text-slate-700 dark:text-slate-350">{detailsTrip.status}</strong></div>
                    <div className="mt-1">Weather Outlook: <strong>{detailsTrip.weather}</strong></div>
                  </div>

                  <div className="md:col-span-2 p-3 bg-slate-50 dark:bg-slate-900 rounded border border-slate-200/20 flex flex-col gap-2">
                    <span className="block text-[8px] uppercase tracking-wider font-black text-slate-400">Traveler names list ({detailsTrip.members?.length || 0})</span>
                    <div className="flex flex-wrap gap-1.5">
                      {detailsTrip.members && detailsTrip.members.length > 0 ? (
                        detailsTrip.members.map((m, idx) => (
                          <span key={idx} className="px-2.5 py-1 bg-white dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800 rounded font-semibold text-[10px]">
                            👤 {m.member_name} ({m.member_type || (m.adult ? 'Adult' : 'Child')})
                          </span>
                        ))
                      ) : (
                        <span className="italic text-slate-400 font-light">Only yourself (Solo)</span>
                      )}
                    </div>
                  </div>

                  <div className="md:col-span-2 p-3 bg-slate-50 dark:bg-slate-900 rounded border border-slate-200/20 flex flex-col gap-1.5">
                    <span className="block text-[8px] uppercase tracking-wider font-black text-slate-400">Selected Interest tags</span>
                    <div className="flex flex-wrap gap-1">
                      {detailsTrip.preferences?.interests ? (
                        detailsTrip.preferences.interests.split(',').map((intTag, i) => (
                          <span key={i} className="px-2 py-0.5 bg-sky-500/10 text-sky-600 dark:text-sky-400 rounded-full font-bold uppercase tracking-wider text-[9px]">
                            {intTag.trim()}
                          </span>
                        ))
                      ) : (
                        <span className="italic text-slate-455 font-light">No interest profile tags selected.</span>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {detailsTab === 'hotel' && (
                <div className="flex flex-col gap-4">
                  {detailsTrip.hotel ? (
                    <div className="glass-panel dark:glass-panel-dark border border-slate-200/40 dark:border-slate-800/40 p-5 rounded-apple-lg flex flex-col md:flex-row gap-5 shadow-sm relative">
                      <div className="md:w-1/3 h-48 rounded-apple overflow-hidden shrink-0">
                        <img src={detailsTrip.hotel.image_url} alt={detailsTrip.hotel.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="md:w-2/3 flex flex-col justify-between gap-3">
                        <div>
                          <div className="flex justify-between items-start gap-2">
                            <h4 className="font-extrabold text-base text-slate-850 dark:text-white">{detailsTrip.hotel.name}</h4>
                            <span className="px-2 py-0.5 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-450 rounded text-[9px] font-bold flex items-center gap-0.5 flex-shrink-0">
                              <Star className="w-2.5 h-2.5 fill-current text-amber-500" />
                              <span>{detailsTrip.hotel.rating}</span>
                            </span>
                          </div>
                          <span className="text-[10px] text-slate-400 block mt-0.5">📍 {detailsTrip.hotel.address}</span>
                          <p className="text-slate-500 dark:text-slate-455 text-[11px] leading-relaxed mt-2.5 font-light">
                            {detailsTrip.hotel.description}
                          </p>
                        </div>
                        <div className="h-px bg-slate-100 dark:bg-slate-900/50"></div>
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                          <div className="flex flex-wrap gap-1">
                            {detailsTrip.hotel.amenities.split(',').map((amenity, idx) => (
                              <span key={idx} className="px-2 py-0.5 bg-slate-100 dark:bg-slate-900 text-slate-550 text-[8px] font-extrabold uppercase rounded">
                                {amenity.trim()}
                              </span>
                            ))}
                          </div>
                          <strong className="text-slate-900 dark:text-sky-400 text-base font-black flex-shrink-0">
                            {detailsTrip.currency} {detailsTrip.hotel.price_per_night.toLocaleString()} <span className="text-[9px] font-normal text-slate-450">/ night</span>
                          </strong>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="p-8 text-center glass-panel dark:glass-panel-dark rounded-apple border border-slate-200/40 dark:border-slate-800/40 flex flex-col items-center gap-2">
                      <Hotel className="w-8 h-8 text-slate-300" />
                      <span className="font-bold text-slate-700 dark:text-slate-350">No Hotel Assigned</span>
                      <p className="text-[11px] text-slate-400 max-w-xs font-light">This trip is for a region with no hotels in database, or hotel lookup was skipped.</p>
                    </div>
                  )}
                </div>
              )}

              {detailsTab === 'itinerary' && (
                <div className="flex flex-col gap-4">
                  {/* Day tabs selection */}
                  <div className="flex gap-1.5 overflow-x-auto pb-1 border-b">
                    {Array.from({ length: detailsTrip.duration }).map((_, idx) => {
                      const dNum = idx + 1;
                      return (
                        <button
                          key={dNum}
                          onClick={() => setActiveItineraryDay(dNum)}
                          className={`px-4 py-1.5 rounded text-[10px] font-extrabold uppercase border transition-all ${
                            activeItineraryDay === dNum
                              ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white'
                              : 'text-slate-500 border-slate-200/55 dark:border-slate-850 hover:bg-slate-50 dark:hover:bg-slate-900'
                          }`}
                        >
                          Day {dNum}
                        </button>
                      );
                    })}
                  </div>

                  {/* Itinerary Timeline Cards */}
                  <div className="relative pl-6 border-l border-slate-200 dark:border-slate-850 flex flex-col gap-6 py-2">
                    {detailsTrip.itinerary && detailsTrip.itinerary.filter((i) => i.day_number === activeItineraryDay).length > 0 ? (
                      detailsTrip.itinerary
                        .filter((i) => i.day_number === activeItineraryDay)
                        .map((item) => {
                          const colors: Record<string, string> = {
                            "Morning": "text-amber-500 bg-amber-500/10 border-amber-500/20",
                            "Afternoon": "text-sky-500 bg-sky-500/10 border-sky-500/20",
                            "Evening": "text-indigo-500 bg-indigo-500/10 border-indigo-500/20",
                            "Night": "text-rose-500 bg-rose-500/10 border-rose-500/20"
                          };
                          const colorClass = colors[item.time_slot] || "text-slate-500 bg-slate-500/10";
                          const isEditing = editingItineraryItem?.id === item.id;

                          return (
                            <div key={item.id} className="relative group">
                              {/* Timeline circle dot */}
                              <div className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-white dark:bg-slate-955 border-2 border-sky-500 flex items-center justify-center">
                                <div className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                              </div>

                              {isEditing ? (
                                <div className="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200/40 rounded-apple flex flex-col gap-3">
                                  <div className="grid grid-cols-2 gap-3">
                                    <div>
                                      <label className="block text-[9px] uppercase font-bold text-slate-400 mb-0.5">Time Slot</label>
                                      <select
                                        value={editActivityTimeSlot}
                                        onChange={(e) => setEditActivityTimeSlot(e.target.value)}
                                        className="w-full bg-white dark:bg-slate-950 border border-slate-200/60 dark:border-slate-800 rounded px-2.5 py-1.5 outline-none font-medium"
                                      >
                                        <option value="Morning">Morning</option>
                                        <option value="Afternoon">Afternoon</option>
                                        <option value="Evening">Evening</option>
                                        <option value="Night">Night</option>
                                      </select>
                                    </div>
                                    <div>
                                      <label className="block text-[9px] uppercase font-bold text-slate-400 mb-0.5">Day Number</label>
                                      <select
                                        value={editActivityDay}
                                        onChange={(e) => setEditActivityDay(parseInt(e.target.value))}
                                        className="w-full bg-white dark:bg-slate-955 border border-slate-200/60 dark:border-slate-800 rounded px-2.5 py-1.5 outline-none font-medium"
                                      >
                                        {Array.from({ length: detailsTrip.duration }).map((_, idx) => (
                                          <option key={idx} value={idx + 1}>Day {idx + 1}</option>
                                        ))}
                                      </select>
                                    </div>
                                    <div className="col-span-2">
                                      <label className="block text-[9px] uppercase font-bold text-slate-400 mb-0.5">Activity Name</label>
                                      <input
                                        type="text"
                                        value={editActivityTitle}
                                        onChange={(e) => setEditActivityTitle(e.target.value)}
                                        className="w-full bg-white dark:bg-slate-955 border border-slate-200/60 dark:border-slate-800 rounded px-2.5 py-1.5 outline-none font-medium"
                                      />
                                    </div>
                                    <div>
                                      <label className="block text-[9px] uppercase font-bold text-slate-400 mb-0.5">Location</label>
                                      <input
                                        type="text"
                                        value={editActivityLocation}
                                        onChange={(e) => setEditActivityLocation(e.target.value)}
                                        className="w-full bg-white dark:bg-slate-955 border border-slate-200/60 dark:border-slate-800 rounded px-2.5 py-1.5 outline-none font-medium"
                                      />
                                    </div>
                                    <div>
                                      <label className="block text-[9px] uppercase font-bold text-slate-400 mb-0.5">Duration</label>
                                      <input
                                        type="text"
                                        value={editActivityDuration}
                                        onChange={(e) => setEditActivityDuration(e.target.value)}
                                        className="w-full bg-white dark:bg-slate-955 border border-slate-200/60 dark:border-slate-800 rounded px-2.5 py-1.5 outline-none font-medium"
                                      />
                                    </div>
                                    <div className="col-span-2">
                                      <label className="block text-[9px] uppercase font-bold text-slate-400 mb-0.5">Notes</label>
                                      <textarea
                                        value={editActivityNotes}
                                        onChange={(e) => setEditActivityNotes(e.target.value)}
                                        className="w-full bg-white dark:bg-slate-955 border border-slate-200/60 dark:border-slate-800 rounded px-2.5 py-1.5 outline-none font-medium h-16 resize-none"
                                      />
                                    </div>
                                  </div>
                                  <div className="flex gap-2 justify-end mt-1.5">
                                    <button
                                      onClick={() => setEditingItineraryItem(null)}
                                      className="px-3.5 py-1.5 border rounded font-bold hover:bg-slate-100 dark:hover:bg-slate-800"
                                    >
                                      Cancel
                                    </button>
                                    <button
                                      onClick={() => handleSaveEditActivity(item.id)}
                                      className="px-4 py-1.5 bg-sky-500 text-white rounded font-bold hover:bg-sky-600"
                                    >
                                      Save Details
                                    </button>
                                  </div>
                                </div>
                              ) : (
                                <div className="p-4 glass-panel dark:glass-panel-dark border border-slate-200/40 dark:border-slate-800/40 rounded-apple flex justify-between items-start gap-4">
                                  <div className="flex-grow">
                                    <div className="flex items-center gap-2">
                                      <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase border ${colorClass}`}>
                                        {item.time_slot}
                                      </span>
                                      <strong className="text-sm font-extrabold text-slate-850 dark:text-white">{item.activity}</strong>
                                    </div>
                                    <span className="text-[10px] text-slate-400 block mt-1.5">📍 {item.location || 'Local Spot'} • ⏱️ {item.duration || 'Flexible'}</span>
                                    <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-light mt-2">{item.notes}</p>
                                  </div>
                                  
                                  <div className="flex gap-1 shrink-0">
                                    <button
                                      onClick={() => {
                                        setEditingItineraryItem(item);
                                        setEditActivityTitle(item.activity);
                                        setEditActivityLocation(item.location || '');
                                        setEditActivityDuration(item.duration || '');
                                        setEditActivityNotes(item.notes || '');
                                        setEditActivityDay(item.day_number);
                                        setEditActivityTimeSlot(item.time_slot);
                                      }}
                                      className="p-1.5 text-slate-400 hover:text-sky-500 hover:bg-sky-500/10 rounded"
                                      title="Edit Activity"
                                    >
                                      <Edit3 className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      onClick={() => handleDeleteActivity(item.id)}
                                      className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 rounded"
                                      title="Delete Activity"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })
                    ) : (
                      <div className="p-8 text-center text-slate-400 italic">No scheduled activities for Day {activeItineraryDay}. Click below to add one.</div>
                    )}
                  </div>

                  {/* Add Custom Activity Form/Button */}
                  {showAddActivityModal ? (
                    <div className="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200/40 rounded-apple flex flex-col gap-3">
                      <h4 className="font-extrabold text-sm text-slate-850 dark:text-white">Add New Activity</h4>
                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div>
                          <label className="block text-[9px] uppercase font-bold text-slate-400 mb-0.5">Time Slot</label>
                          <select
                            value={newActivityTimeSlot}
                            onChange={(e) => setNewActivityTimeSlot(e.target.value)}
                            className="w-full bg-white dark:bg-slate-950 border border-slate-200/60 dark:border-slate-800 rounded px-2.5 py-1.5 outline-none font-medium"
                          >
                            <option value="Morning">Morning</option>
                            <option value="Afternoon">Afternoon</option>
                            <option value="Evening">Evening</option>
                            <option value="Night">Night</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[9px] uppercase font-bold text-slate-400 mb-0.5">Day Number</label>
                          <select
                            value={newActivityDay}
                            onChange={(e) => setNewActivityDay(parseInt(e.target.value))}
                            className="w-full bg-white dark:bg-slate-955 border border-slate-200/60 dark:border-slate-800 rounded px-2.5 py-1.5 outline-none font-medium"
                          >
                            {Array.from({ length: detailsTrip.duration }).map((_, idx) => (
                              <option key={idx} value={idx + 1}>Day {idx + 1}</option>
                            ))}
                          </select>
                        </div>
                        <div className="col-span-2">
                          <label className="block text-[9px] uppercase font-bold text-slate-400 mb-0.5">Activity Title</label>
                          <input
                            type="text"
                            placeholder="e.g. Visit Museum"
                            value={newActivityTitle}
                            onChange={(e) => setNewActivityTitle(e.target.value)}
                            className="w-full bg-white dark:bg-slate-955 border border-slate-200/60 dark:border-slate-800 rounded px-2.5 py-1.5 outline-none font-medium"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] uppercase font-bold text-slate-400 mb-0.5">Location</label>
                          <input
                            type="text"
                            placeholder="e.g. City Palace"
                            value={newActivityLocation}
                            onChange={(e) => setNewActivityLocation(e.target.value)}
                            className="w-full bg-white dark:bg-slate-955 border border-slate-200/60 dark:border-slate-800 rounded px-2.5 py-1.5 outline-none font-medium"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] uppercase font-bold text-slate-400 mb-0.5">Duration</label>
                          <input
                            type="text"
                            placeholder="e.g. 2 Hours"
                            value={newActivityDuration}
                            onChange={(e) => setNewActivityDuration(e.target.value)}
                            className="w-full bg-white dark:bg-slate-955 border border-slate-200/60 dark:border-slate-800 rounded px-2.5 py-1.5 outline-none font-medium"
                          />
                        </div>
                        <div className="col-span-2">
                          <label className="block text-[9px] uppercase font-bold text-slate-400 mb-0.5">Notes</label>
                          <textarea
                            placeholder="Describe what you plan to do..."
                            value={newActivityNotes}
                            onChange={(e) => setNewActivityNotes(e.target.value)}
                            className="w-full bg-white dark:bg-slate-955 border border-slate-200/60 dark:border-slate-800 rounded px-2.5 py-1.5 outline-none font-medium h-16 resize-none"
                          />
                        </div>
                      </div>
                      <div className="flex gap-2 justify-end mt-1.5">
                        <button
                          onClick={() => setShowAddActivityModal(false)}
                          className="px-3.5 py-1.5 border rounded font-bold hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={handleAddCustomActivity}
                          className="px-4 py-1.5 bg-emerald-500 text-white rounded font-bold hover:bg-emerald-600"
                        >
                          Add to Schedule
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        setNewActivityDay(activeItineraryDay);
                        setShowAddActivityModal(true);
                      }}
                      className="w-full py-3 bg-sky-500/10 border border-dashed border-sky-500/30 text-sky-600 dark:text-sky-400 rounded-apple font-bold hover:bg-sky-500/20 flex items-center justify-center gap-1.5"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Custom Activity to Day {activeItineraryDay}</span>
                    </button>
                  )}
                </div>
              )}

              {detailsTab === 'wishlist' && (
                <div className="flex flex-col gap-4">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] uppercase font-black text-slate-400">Discover Sights in {detailsTrip.destination_name}</span>
                    <span className="text-[9px] text-slate-500">Click to add sights to Day {activeItineraryDay} schedule</span>
                  </div>

                  {detailsTrip.wishlist_suggestions && detailsTrip.wishlist_suggestions.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {detailsTrip.wishlist_suggestions.map((attr) => (
                        <div
                          key={attr.id}
                          className="p-4 glass-panel dark:glass-panel-dark border border-slate-200/40 dark:border-slate-800/40 rounded-apple flex gap-4 card-hover-effect relative overflow-hidden"
                        >
                          <div className="w-16 h-16 rounded overflow-hidden shrink-0">
                            <img src={attr.image_url} alt={attr.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-grow flex flex-col justify-between">
                            <div>
                              <div className="flex justify-between items-start gap-1">
                                <h5 className="font-extrabold text-[13px] text-slate-850 dark:text-white line-clamp-1">{attr.name}</h5>
                                <span className="px-1.5 py-0.5 bg-amber-500/10 text-amber-600 rounded text-[8px] font-bold flex items-center gap-0.5">
                                  ⭐ {attr.rating}
                                </span>
                              </div>
                              <span className="text-[9px] text-slate-450 block mt-0.5">{attr.timings} • {attr.duration}</span>
                            </div>
                            <button
                              onClick={() => handleAddWishlistToItinerary(attr)}
                              className="mt-2 w-fit py-1 px-3 bg-sky-500 hover:bg-sky-655 text-white font-bold rounded text-[9px] flex items-center gap-1"
                            >
                              <Plus className="w-3 h-3" />
                              <span>Add to Day {activeItineraryDay}</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-8 text-center text-slate-400 italic">All local attractions are currently added to your itinerary!</div>
                  )}
                </div>
              )}

              <button
                onClick={() => {
                  setDetailsTrip(null);
                  setEditingItineraryItem(null);
                  setShowAddActivityModal(false);
                }}
                className="w-full py-2.5 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-350 rounded font-bold mt-2 shadow-sm text-center border border-slate-200/40 dark:border-slate-800/40 text-[11px]"
              >
                Close Details & Schedule
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* DELETE CONFIRMATION DIALOG */}
      <AnimatePresence>
        {deletingTripId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm px-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass-panel dark:glass-panel-dark max-w-sm w-full p-6 border border-slate-200/50 dark:border-slate-800/60 rounded-apple-lg shadow-premium flex flex-col gap-4 text-center items-center"
            >
              <div className="w-12 h-12 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center border border-rose-500/20">
                <Trash2 className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-850 dark:text-white text-base">Permanently Delete Trip?</h4>
                <p className="text-xs text-slate-450 dark:text-slate-400 leading-relaxed font-light mt-1.5">
                  Are you sure you want to delete this trip plan? All associated member configurations and routing settings will be deleted from databases. This action is irreversible.
                </p>
              </div>
              <div className="flex gap-3 w-full mt-2">
                <button
                  onClick={() => setDeletingTripId(null)}
                  className="flex-grow py-2 rounded-apple border border-slate-200 dark:border-slate-855 text-slate-655 dark:text-slate-350 text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-900"
                >
                  Cancel Check
                </button>
                <button
                  onClick={handleDeleteTripExecute}
                  className="flex-grow py-2 rounded-apple bg-rose-500 hover:bg-rose-650 text-white text-xs font-bold"
                >
                  Delete Plan
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default DashboardPortal;
