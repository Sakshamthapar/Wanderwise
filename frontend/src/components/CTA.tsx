import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Compass } from 'lucide-react';

export const CTA: React.FC = () => {
  return (
    <section className="py-24 px-6 relative overflow-hidden bg-slate-50 dark:bg-slate-950">
      <div className="max-w-5xl mx-auto relative">
        {/* Glow ambient background graphics */}
        <div className="absolute top-[20%] left-[30%] w-72 h-72 bg-sky-400/20 rounded-full blur-3xl opacity-60 z-0"></div>
        <div className="absolute bottom-[20%] right-[30%] w-72 h-72 bg-emerald-400/20 rounded-full blur-3xl opacity-60 z-0"></div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, cubicBezier: [0.16, 1, 0.3, 1] }}
          className="relative z-10 glass-panel dark:glass-panel-dark rounded-apple-lg border border-slate-200/40 dark:border-slate-800/40 p-12 md:p-16 text-center shadow-premium flex flex-col items-center gap-6"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-650 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Itinerary Builder</span>
          </span>
          
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-white font-sans max-w-xl">
            Start Planning Your Next <span className="text-gradient-teal-blue">Adventure</span> Today
          </h2>
          
          <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto text-sm md:text-base font-light leading-relaxed">
            Create optimized schedules, discover local culinary traditions, and explore native cultures with your personalized AI itinerary generator.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-4 w-full sm:w-auto">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="premium-button-primary bg-emerald-500 hover:bg-emerald-600 px-8 py-3.5 flex items-center justify-center gap-2"
            >
              <Compass className="w-4 h-4" />
              <span>Plan My Trip</span>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="premium-button-secondary dark:premium-button-secondary-dark px-8 py-3.5 flex items-center justify-center"
            >
              <span>Explore Destinations</span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
