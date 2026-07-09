import React from 'react';
import { motion } from 'framer-motion';

interface FeatureCardProps {
  title: string;
  description: string;
  tag: string;
  icon: React.ReactNode;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({ title, description, tag, icon }) => {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.3, cubicBezier: [0.16, 1, 0.3, 1] }}
      className="glass-panel dark:glass-panel-dark p-6 rounded-apple border border-slate-200/40 dark:border-slate-800/40 flex flex-col gap-4 shadow-sm hover:shadow-premium transition-all duration-300 group"
    >
      {/* Icon Wrapper */}
      <div className="p-3.5 bg-slate-50 dark:bg-slate-900 rounded-apple-lg w-fit text-slate-850 dark:text-slate-200 group-hover:bg-sky-50 dark:group-hover:bg-sky-950 transition-colors duration-300">
        {icon}
      </div>

      <div>
        <span className="text-[11px] font-bold uppercase tracking-wider text-sky-500 mb-1.5 block">
          {tag}
        </span>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 leading-snug">
          {title}
        </h3>
        <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
};

export default FeatureCard;
