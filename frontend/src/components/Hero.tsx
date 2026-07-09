import React from 'react';
import SearchBar from './SearchBar';
import { ASSET_PATHS } from '../constants';
import { motion } from 'framer-motion';
import { Sparkles, Route, BadgeCheck, Compass } from 'lucide-react';

export const Hero: React.FC = () => {
  const floatingBadges = [
    { text: 'AI Trip Planner', icon: <Sparkles className="w-4 h-4 text-purple-500" /> },
    { text: 'Smart Recommendations', icon: <Route className="w-4 h-4 text-sky-500" /> },
    { text: 'Budget Friendly', icon: <BadgeCheck className="w-4 h-4 text-emerald-500" /> },
    { text: 'Real-time Updates', icon: <Compass className="w-4 h-4 text-amber-500" /> },
  ];

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center items-center pt-24 pb-16 overflow-hidden">
      {/* Background Graphic Image Layer with Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src={ASSET_PATHS.HERO_BG}
          alt="Travel Landscape Background"
          className="w-full h-full object-cover brightness-[0.97] dark:brightness-[0.4]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-slate-50/10 to-transparent dark:from-slate-950 dark:via-slate-950/20"></div>
      </div>

      {/* Floating Graphic Plane */}
      <motion.div
        animate={{
          x: [0, 40, 0],
          y: [0, -15, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 10,
          ease: 'easeInOut',
        }}
        className="absolute top-28 right-[15%] hidden lg:block opacity-40 z-10"
      >
        <svg
          className="w-12 h-12 text-slate-400"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
          />
        </svg>
      </motion.div>

      {/* Central Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Columns - Header & Search */}
        <div className="lg:col-span-8 flex flex-col items-start gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-sky-50 dark:bg-sky-950/50 text-sky-600 dark:text-sky-400 text-xs font-bold uppercase tracking-wider mb-4 border border-sky-100 dark:border-sky-900/50">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Next-Gen Travel Intelligence</span>
            </span>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.08] text-slate-900 dark:text-white font-sans max-w-xl">
              Plan <span className="text-sky-500">Smarter.</span> <br />
              Travel <span className="text-gradient-teal-blue">Better.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-650 dark:text-slate-300 max-w-xl mt-4 font-light leading-relaxed">
              Your AI-powered travel companion for dream destinations, local culture, dining habits, and unforgettable journeys.
            </p>
          </motion.div>

          {/* SearchBar Widget */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-full mt-2"
          >
            <SearchBar />
          </motion.div>

          {/* Floating Badges Tags Layout */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="flex flex-wrap gap-3 mt-6"
          >
            {floatingBadges.map((badge, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-4 py-2 rounded-full glass-panel dark:glass-panel-dark border border-white/60 dark:border-slate-800/40 text-xs font-semibold text-slate-700 dark:text-slate-350 shadow-sm"
              >
                {badge.icon}
                <span>{badge.text}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Columns - Premium Card Showcase */}
        <div className="lg:col-span-4 hidden lg:flex justify-center relative">
          {/* Floating Bali Travel Card */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-72 glass-panel dark:glass-panel-dark p-3.5 rounded-apple-lg border border-white/80 dark:border-slate-800/60 shadow-premium relative z-10"
          >
            <img
              src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=400&q=80"
              alt="Bali Island"
              className="w-full h-40 object-cover rounded-apple mb-3"
            />
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white">Bali, Indonesia</h3>
                <span className="text-xs text-slate-400">Southeast Asia</span>
              </div>
              <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/50 text-[11px] font-bold text-emerald-600">
                <span>4.8</span>
              </div>
            </div>
            <div className="h-px bg-slate-100 dark:bg-slate-900 my-2.5"></div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-450 dark:text-slate-400">From</span>
              <span className="font-extrabold text-slate-800 dark:text-sky-400">$49 / day</span>
            </div>
          </motion.div>

          {/* Background Ambient Glow */}
          <div className="absolute top-[20%] left-[20%] w-48 h-48 bg-sky-400/20 rounded-full blur-3xl opacity-60 z-0"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
