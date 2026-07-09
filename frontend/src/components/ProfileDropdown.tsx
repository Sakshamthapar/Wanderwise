import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Heart, Compass, Settings, LogOut, ChevronDown } from 'lucide-react';

export const ProfileDropdown: React.FC = () => {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate('/');
  };

  const menuItems = [
    { label: 'My Profile', href: '/profile', icon: <User className="w-4 h-4 text-slate-500" /> },
    { label: 'Saved Trips', href: '/saved-trips', icon: <Heart className="w-4 h-4 text-rose-500" /> },
    { label: 'My Wishlist', href: '/wishlist', icon: <Heart className="w-4 h-4 text-rose-550 fill-rose-500" /> },
    { label: 'My Itineraries', href: '/itineraries', icon: <Compass className="w-4 h-4 text-sky-500" /> },
    { label: 'Settings', href: '/settings', icon: <Settings className="w-4 h-4 text-slate-500" /> },
  ];

  if (!user) return null;

  // Fallback initial letter
  const initial = user.username ? user.username.charAt(0).toUpperCase() : 'U';

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Avatar Click Target */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-brand-100 rounded-full p-0.5 transition-all"
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label="User menu"
      >
        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-sky-400 to-emerald-400 flex items-center justify-center text-white font-extrabold text-sm shadow-sm select-none border border-white dark:border-slate-800">
          <span>{initial}</span>
        </div>
        <ChevronDown className={`w-3.5 h-3.5 text-slate-500 dark:text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown Menu Container */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.25, cubicBezier: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 mt-3.5 w-60 glass-panel dark:glass-panel-dark rounded-apple-lg border border-slate-200/50 dark:border-slate-800/60 shadow-lg p-2.5 z-50 origin-top-right"
          >
            {/* Header info */}
            <div className="px-3 py-2.5 flex flex-col border-b border-slate-100 dark:border-slate-850/80 mb-1.5">
              <span className="text-sm font-bold text-slate-800 dark:text-white truncate">
                {user.username}
              </span>
              <span className="text-[11px] text-slate-400 dark:text-slate-400 truncate">
                {user.email}
              </span>
            </div>

            {/* Menu List */}
            <div className="flex flex-col gap-0.5">
              {menuItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 text-xs font-semibold rounded-apple text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>

            <div className="h-px bg-slate-100 dark:bg-slate-900 my-1.5"></div>

            {/* Logout Option */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 w-full px-3 py-2.5 text-xs font-bold rounded-apple text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors text-left"
            >
              <LogOut className="w-4 h-4" />
              <span>Log Out</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProfileDropdown;
