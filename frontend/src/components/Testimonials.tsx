import React from 'react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS_LIST } from '../constants';
import { motion } from 'framer-motion';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <header className="text-center mb-16">
          <span className="px-3 py-1 bg-sky-50 dark:bg-sky-950/40 text-sky-650 dark:text-sky-400 text-xs font-bold uppercase tracking-wider rounded-full">
            Reviews
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mt-4 font-sans">
            Trusted by Travelers Worldwide
          </h2>
          <p className="text-slate-500 dark:text-slate-450 mt-2 max-w-lg mx-auto font-light">
            Read what our global explorer community has to say about their WanderWise adventures.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS_LIST.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-panel dark:glass-panel-dark p-8 rounded-apple border border-slate-200/40 dark:border-slate-800/40 shadow-sm relative flex flex-col justify-between"
            >
              {/* Quote Icon watermark */}
              <Quote className="absolute top-6 right-6 w-8 h-8 text-slate-100 dark:text-slate-900/60" />

              <div>
                {/* Rating Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(item.rating)
                          ? 'text-amber-400 fill-current'
                          : 'text-slate-200'
                      }`}
                    />
                  ))}
                </div>

                <p className="text-slate-650 dark:text-slate-300 text-sm italic leading-relaxed mb-6 font-light">
                  "{item.comment}"
                </p>
              </div>

              {/* Author Details Section */}
              <div className="flex items-center gap-3">
                <img
                  src={item.avatar}
                  alt={item.author}
                  className="w-10 h-10 object-cover rounded-full shadow-sm"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    {item.author}
                  </h4>
                  <span className="text-[11px] text-slate-400 font-medium">
                    {item.role}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
