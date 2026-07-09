import React from 'react';
import { Compass, Shield, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export const About: React.FC = () => {
  const cards = [
    { title: 'AI Intelligence', desc: 'Personalized routes constructed dynamically.', icon: <Compass className="w-5 h-5 text-sky-500" /> },
    { title: 'Trusted Coordinates', desc: 'Sights cross-checked against travel indexes.', icon: <Shield className="w-5 h-5 text-emerald-500" /> },
    { title: 'Aesthetic Focus', desc: 'Apple-level spacing designed to inspire plans.', icon: <Award className="w-5 h-5 text-purple-500" /> }
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-24 min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-10"
      >
        <div className="text-center max-w-xl mx-auto flex flex-col gap-3">
          <span className="px-3 py-1 rounded bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 text-[10px] font-bold uppercase tracking-wider w-fit mx-auto">
            Our Vision
          </span>
          <h1 className="text-4xl font-extrabold text-slate-850 dark:text-white tracking-tight">
            Dream. Plan. Explore.
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-light leading-relaxed">
            WanderWise is an intelligent AI-powered travel companion that helps you build custom itineraries, check budgets, and discover local food.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((c, i) => (
            <div key={i} className="glass-panel dark:glass-panel-dark p-6 rounded-apple border border-slate-200/40 dark:border-slate-800/40 shadow-sm flex flex-col gap-4">
              <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-apple w-fit">
                {c.icon}
              </div>
              <div>
                <h3 className="font-bold text-slate-800 dark:text-white text-sm">{c.title}</h3>
                <p className="text-xs text-slate-450 dark:text-slate-400 font-light mt-1.5 leading-relaxed">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="glass-panel dark:glass-panel-dark rounded-apple-lg border border-slate-200/40 dark:border-slate-800/40 p-8 shadow-premium text-center">
          <h2 className="text-xl font-bold text-slate-850 dark:text-white mb-2">Designed for modern explorers</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-light leading-relaxed max-w-lg mx-auto">
            WanderWise focuses on search curation and planning rather than bookings. Our mission is to prevent screen cluttering and assist travelers globally.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default About;
