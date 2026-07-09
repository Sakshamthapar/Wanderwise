import React, { useState } from 'react';
import { MapPin, Calendar, Users, Search, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export const SearchBar: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'destinations' | 'ai-planner' | 'activities'>('destinations');
  const [destination, setDestination] = useState('');
  const [travelers, setTravelers] = useState('2 Adults');
  const [showTravelerDropdown, setShowTravelerDropdown] = useState(false);

  const handleSearchSubmit = () => {
    if (destination.trim()) {
      navigate(`/destinations?q=${encodeURIComponent(destination)}`);
    } else {
      navigate(`/destinations`);
    }
  };

  const tabs = [
    { id: 'destinations', name: 'Destinations', icon: <MapPin className="w-4 h-4" /> },
    { id: 'ai-planner', name: 'AI Planner', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'activities', name: 'Activities', icon: <Users className="w-4 h-4" /> },
  ] as const;

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Tabs Layout */}
      <div className="flex gap-2 mb-3 ml-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
              activeTab === tab.id
                ? 'bg-white dark:bg-slate-900 text-sky-500 shadow-sm border border-slate-100 dark:border-slate-800'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            {tab.icon}
            <span>{tab.name}</span>
          </button>
        ))}
      </div>

      {/* Main Glassmorphic Search Bar Grid Container */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-sky-400/20 to-emerald-400/20 rounded-apple-lg blur-2xl opacity-60"></div>
        <div className="relative glass-panel dark:glass-panel-dark rounded-apple-lg p-3 grid grid-cols-1 md:grid-cols-12 gap-3 items-center shadow-premium">
          {/* Destination Form Field */}
          <div className="md:col-span-5 flex items-center gap-3 px-4 py-3 border-r border-slate-100 dark:border-slate-800/80">
            <MapPin className="w-5 h-5 text-slate-400 flex-shrink-0" />
            <div className="w-full">
              <label htmlFor="dest-input" className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-0.5">
                Destination
              </label>
              <input
                id="dest-input"
                type="text"
                placeholder="Where do you want to explore?"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full bg-transparent border-none outline-none text-[15px] text-slate-800 dark:text-slate-100 placeholder:text-slate-400 font-medium"
              />
            </div>
          </div>

          {/* Check-In / Check-Out Form Field */}
          <div className="md:col-span-4 flex items-center gap-3 px-4 py-3 border-r border-slate-100 dark:border-slate-800/80">
            <Calendar className="w-5 h-5 text-slate-400 flex-shrink-0" />
            <div className="w-full">
              <label htmlFor="dates-input" className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-0.5">
                Check-in - Check-out
              </label>
              <input
                id="dates-input"
                type="text"
                placeholder="Add dates"
                readOnly
                className="w-full bg-transparent border-none outline-none text-[15px] text-slate-800 dark:text-slate-100 placeholder:text-slate-400 font-medium cursor-pointer"
              />
            </div>
          </div>

          {/* Travelers Selector Field */}
          <div className="md:col-span-3 flex items-center gap-3 px-4 py-3 relative">
            <Users className="w-5 h-5 text-slate-400 flex-shrink-0" />
            <div className="w-full cursor-pointer" onClick={() => setShowTravelerDropdown(!showTravelerDropdown)}>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-0.5">
                Travelers
              </label>
              <span className="block text-[15px] text-slate-800 dark:text-slate-100 font-medium select-none">
                {travelers}
              </span>
            </div>

            {/* Travelers Selector Dropdown Popover */}
            {showTravelerDropdown && (
              <div className="absolute top-[68px] left-0 right-0 z-30 glass-panel dark:glass-panel-dark rounded-apple border border-slate-200 dark:border-slate-850 p-4 flex flex-col gap-3 shadow-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">Adults</span>
                    <span className="block text-[10px] text-slate-400">Age 13 or above</span>
                  </div>
                  <div className="flex gap-2 items-center">
                    <button
                      onClick={() => setTravelers('1 Adult')}
                      className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center text-sm font-bold text-slate-700 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-900"
                    >
                      -
                    </button>
                    <span className="text-sm font-bold text-slate-800 dark:text-slate-200">2</span>
                    <button
                      onClick={() => setTravelers('3 Adults')}
                      className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center text-sm font-bold text-slate-700 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-900"
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => setShowTravelerDropdown(false)}
                  className="premium-button-primary py-2 text-xs font-semibold mt-2"
                >
                  Done
                </button>
              </div>
            )}
          </div>

          {/* Action button Grid Area */}
          <div className="col-span-12 md:col-span-12 flex justify-end mt-2 md:mt-0">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSearchSubmit}
              className="premium-button-primary bg-sky-500 hover:bg-sky-600 rounded-apple w-full md:w-auto px-8 py-3.5 flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4" />
              <span>{activeTab === 'ai-planner' ? 'AI Plan My Trip' : 'Search'}</span>
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
