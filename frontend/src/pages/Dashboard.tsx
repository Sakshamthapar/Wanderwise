import React from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import FeatureCard from '../components/FeatureCard';
import DestinationCard from '../components/DestinationCard';
import Stats from '../components/Stats';
import Testimonials from '../components/Testimonials';
import CTA from '../components/CTA';
import { TOP_DESTINATIONS, FEATURES_LIST, CATEGORIES_LIST, ASSET_PATHS } from '../constants';
import * as Icons from 'lucide-react';
import { Sparkles, Route, BadgeCheck } from 'lucide-react';

export const Dashboard: React.FC = () => {
  // Helper to dynamically render Lucide Icons by string name
  const renderCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Icons.Sparkles className="w-5 h-5 text-sky-500" />;
      case 'Mountain':
        return <Icons.Mountain className="w-5 h-5 text-emerald-500" />;
      case 'Waves':
        return <Icons.Waves className="w-5 h-5 text-blue-500" />;
      case 'Gem':
        return <Icons.Gem className="w-5 h-5 text-amber-500" />;
      case 'Users':
        return <Icons.Users className="w-5 h-5 text-purple-500" />;
      case 'User':
        return <Icons.User className="w-5 h-5 text-pink-500" />;
      case 'Compass':
        return <Icons.Compass className="w-5 h-5 text-rose-500" />;
      case 'Globe':
        return <Icons.Globe className="w-5 h-5 text-teal-500" />;
      default:
        return <Icons.Compass className="w-5 h-5" />;
    }
  };

  const featureIcons: Record<string, React.ReactNode> = {
    'ai-planning': <Sparkles className="w-6 h-6 text-purple-500" />,
    'smart-routes': <Route className="w-6 h-6 text-sky-500" />,
    'budget-friendly': <BadgeCheck className="w-6 h-6 text-emerald-500" />,
    'weather-intel': <Icons.CloudSun className="w-6 h-6 text-amber-500" />,
    'hidden-gems': <Icons.Utensils className="w-6 h-6 text-orange-500" />,
    'custom-itinerary': <Icons.Sliders className="w-6 h-6 text-indigo-500" />,
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* 2. Hero Section (Includes SearchBar inside) */}
      <Hero />

      {/* 3. Why WanderWise Section */}
      <section id="explore" className="py-24 max-w-7xl mx-auto px-6">
        <header className="text-center mb-16">
          <span className="px-3 py-1 bg-sky-50 dark:bg-sky-950/40 text-sky-650 dark:text-sky-400 text-xs font-bold uppercase tracking-wider rounded-full">
            Core Values
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mt-4 font-sans">
            Why Choose WanderWise?
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-lg mx-auto font-light">
            We coordinate multiple travel data layers to structure context-rich, cost-aware schedules.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES_LIST.map((feat) => (
            <FeatureCard
              key={feat.id}
              title={feat.title}
              description={feat.description}
              tag={feat.tag}
              icon={featureIcons[feat.id] || <Icons.Sparkles className="w-6 h-6" />}
            />
          ))}
        </div>
      </section>

      {/* 4. Top Destinations Section */}
      <section id="destinations" className="py-24 bg-white dark:bg-slate-900/20">
        <div className="max-w-7xl mx-auto px-6">
          <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div>
              <span className="px-3 py-1 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-650 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider rounded-full">
                Trending Sights
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mt-4 font-sans">
                Top Destinations for You
              </h2>
            </div>
            <button className="flex items-center gap-1.5 text-sm font-semibold text-sky-500 hover:text-sky-600 dark:hover:text-sky-400 transition-colors">
              <span>View all destinations</span>
              <Icons.ArrowRight className="w-4 h-4" />
            </button>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TOP_DESTINATIONS.map((dest) => (
              <DestinationCard
                key={dest.id}
                title={dest.title}
                location={dest.location}
                rating={dest.rating}
                reviewsCount={dest.reviewsCount}
                description={dest.description}
                image={dest.image}
                budget={dest.budget}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. AI Trip Planner Showcase */}
      <section id="ai-planner" className="py-24 max-w-7xl mx-auto px-6">
        <div className="glass-panel dark:glass-panel-dark rounded-apple-lg border border-slate-200/40 dark:border-slate-800/40 p-8 md:p-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center shadow-premium relative">
          <div className="absolute top-6 right-6 w-20 h-20 bg-sky-300/10 rounded-full blur-2xl"></div>
          
          <div className="lg:col-span-7 flex flex-col items-start gap-5">
            <span className="px-3 py-1 bg-sky-50 dark:bg-sky-950/40 text-sky-650 dark:text-sky-400 text-xs font-bold uppercase tracking-wider rounded-full">
              Planner Guide
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white font-sans">
              Let <span className="text-sky-500">AI Plan</span> Your Perfect Trip
            </h2>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-light">
              Tell us your preferences (budget limits, travel pace, dining habits, and destination sights). WanderWise aggregates maps and travel insights to formulate custom, optimized routes instantly.
            </p>
            <div className="flex flex-col gap-3 mt-2">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center text-emerald-650 dark:text-emerald-400">
                  <Icons.Check className="w-3.5 h-3.5" />
                </div>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-350">100% Customized Route Plans</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center text-emerald-650 dark:text-emerald-400">
                  <Icons.Check className="w-3.5 h-3.5" />
                </div>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-350">Avoid Crowds with Real-time Caching</span>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="premium-button-primary bg-emerald-500 hover:bg-emerald-600 rounded-apple px-8 py-3.5 flex items-center gap-2 mt-4"
            >
              <Sparkles className="w-4 h-4" />
              <span>Plan My Trip</span>
            </motion.button>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <motion.img
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 5,
                ease: 'easeInOut',
              }}
              src={ASSET_PATHS.AI_ROBOT}
              alt="Cute AI Assistant Mascot Illustration"
              className="max-h-72 object-contain"
              onError={(e) => {
                // Fallback SVG if not fully loaded
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
        </div>
      </section>

      {/* 7. Travel Categories Section */}
      <section className="py-20 bg-white dark:bg-slate-900/20 border-t border-slate-100 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <header className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-slate-100">
              Browse by Travel Category
            </h2>
            <p className="text-slate-400 mt-2 text-sm">
              Discover itineraries customized to your favorite styles.
            </p>
          </header>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {CATEGORIES_LIST.map((cat, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.03, y: -2 }}
                className="glass-panel dark:glass-panel-dark px-4 py-6 rounded-apple border border-slate-200/40 dark:border-slate-800/40 flex flex-col items-center gap-3 text-center cursor-pointer shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-full">
                  {renderCategoryIcon(cat.icon)}
                </div>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  {cat.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Testimonials Section */}
      <Testimonials />

      {/* 9. Statistics Section */}
      <Stats />

      {/* 10. Call To Action Section */}
      <CTA />
    </div>
  );
};

export default Dashboard;
