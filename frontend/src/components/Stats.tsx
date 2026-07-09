import React from 'react';
import { STATS_LIST } from '../constants';
import { motion } from 'framer-motion';

export const Stats: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-950/40 border-y border-slate-100 dark:border-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS_LIST.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center flex flex-col gap-1.5"
            >
              <span className="text-4xl md:text-5xl font-black text-sky-500 dark:text-sky-400 font-sans tracking-tight">
                {stat.value}
              </span>
              <span className="text-base font-bold text-slate-800 dark:text-slate-100">
                {stat.label}
              </span>
              <span className="text-xs text-slate-400">
                {stat.desc}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
