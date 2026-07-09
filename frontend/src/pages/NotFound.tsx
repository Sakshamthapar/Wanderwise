import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export const NotFound: React.FC = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center py-16 px-6 relative bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      {/* Background radial blurs */}
      <div className="absolute top-[20%] left-[20%] w-72 h-72 bg-sky-300/10 rounded-full blur-3xl opacity-60"></div>
      <div className="absolute bottom-[20%] right-[20%] w-72 h-72 bg-emerald-300/10 rounded-full blur-3xl opacity-60"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, cubicBezier: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md relative z-10 text-center"
      >
        <div className="glass-panel dark:glass-panel-dark rounded-apple-lg border border-slate-200/40 dark:border-slate-800/40 p-8 md:p-10 shadow-premium flex flex-col items-center gap-6">
          {/* Lost compass badge */}
          <div className="w-16 h-16 rounded-full bg-sky-50 dark:bg-sky-950/40 flex items-center justify-center text-sky-500 border border-sky-100 dark:border-sky-900/30 shadow-sm animate-float">
            <Compass className="w-8 h-8" />
          </div>

          <div>
            <h1 className="text-4xl font-black text-slate-850 dark:text-white tracking-tight">404</h1>
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200 mt-2">Destination Lost</h2>
            <p className="text-xs text-slate-450 dark:text-slate-400 mt-3.5 leading-relaxed font-light px-4">
              We mapped the coordinates, but this specific travel route doesn't exist in our catalog list. Let's redirect you back to safety.
            </p>
          </div>

          <Link
            to="/"
            className="premium-button-primary bg-sky-500 hover:bg-sky-600 w-full py-3 flex items-center justify-center gap-2 mt-4 text-xs font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;
