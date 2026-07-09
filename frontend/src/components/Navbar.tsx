import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { ASSET_PATHS } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import ProfileDropdown from './ProfileDropdown';

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ darkMode, toggleDarkMode }) => {
  const { isAuthenticated, logout } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Destinations', path: '/destinations' },
    { name: 'AI Trip Planner', path: '/planner' },
    { name: 'Explore', path: '/destinations' },
    ...(isAuthenticated ? [{ name: 'My Wishlist', path: '/wishlist' }] : []),
    { name: 'About', path: '/about' },
    { name: 'Blog', path: '/blog' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, cubicBezier: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-350 px-6 py-4 ${
          isScrolled
            ? 'glass-panel dark:glass-panel-dark border-b border-slate-200/40 dark:border-slate-800/40 shadow-glass'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Logo Brand */}
          <Link
            id="brand-logo-nav-link"
            to="/"
            className="flex items-center gap-2.5 text-2xl font-extrabold text-slate-900 dark:text-white font-sans tracking-tight"
          >
            <img
              src={ASSET_PATHS.LOGO}
              alt="WanderWise Logo"
              className="w-7 h-7 object-contain rounded-full shadow-sm"
              onError={(e) => {
                // Fallback icon markup if not fully loaded
                e.currentTarget.style.display = 'none';
              }}
            />
            <span>
              Wander<span className="text-sky-500">Wise</span>
            </span>
          </Link>

          {/* Desktop Navigation Link Tabs */}
          <div className="hidden lg:flex items-center gap-8 text-[15px] font-medium text-slate-600 dark:text-slate-350">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors relative py-1 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-sky-500 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </div>

          {/* Desktop Right Settings (Auth & Theme Switches) */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Theme Toggle Toggle Button */}
            <button
              onClick={toggleDarkMode}
              className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-full transition-colors focus:outline-none"
              aria-label="Toggle Theme Mode"
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-amber-400" />
              ) : (
                <Moon className="w-5 h-5 text-slate-600" />
              )}
            </button>

            {isAuthenticated ? (
              <ProfileDropdown />
            ) : (
              <>
                <Link
                  id="desktop-signin-btn"
                  to="/login"
                  className="px-5 py-2.5 text-sm font-semibold rounded-apple text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  id="desktop-signup-btn"
                  to="/signup"
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-emerald-500 hover:bg-emerald-600 rounded-apple shadow-premium hover:shadow-premium-hover transition-all duration-200"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Screen Toggle */}
          <div className="lg:hidden flex items-center gap-3">
            <button
              onClick={toggleDarkMode}
              className="p-2 text-slate-500 dark:text-slate-400 rounded-full hover:bg-slate-150 focus:outline-none"
              aria-label="Toggle Theme Mode"
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-800 dark:text-slate-200 rounded-full hover:bg-slate-150 focus:outline-none"
              aria-expanded={isMobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Panel Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[72px] left-0 right-0 z-40 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-900 shadow-lg px-6 py-6 lg:hidden flex flex-col gap-6"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-base font-semibold text-slate-700 dark:text-slate-350 hover:text-sky-500 dark:hover:text-sky-400 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="h-px bg-slate-100 dark:bg-slate-900"></div>

            <div className="flex flex-col gap-3">
              {isAuthenticated ? (
                <button
                  onClick={() => {
                    logout();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full py-3 text-center text-sm font-bold text-white bg-rose-500 hover:bg-rose-600 rounded-apple shadow-premium transition-colors"
                >
                  Log Out
                </button>
              ) : (
                <>
                  <Link
                    id="mobile-signin-btn"
                    to="/login"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full py-3 text-center text-sm font-semibold rounded-apple border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
                  >
                    Sign In
                  </Link>
                  <Link
                    id="mobile-signup-btn"
                    to="/signup"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full py-3 text-center text-sm font-semibold text-white bg-emerald-500 hover:bg-emerald-600 rounded-apple shadow-premium transition-all duration-200"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
