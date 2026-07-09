import React from 'react';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const Blog: React.FC = () => {
  const posts = [
    { title: 'The Ultimate Bali Hidden Beach Checklist', author: 'Sophia Rossi', date: 'June 28, 2026', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=500&q=80' },
    { title: 'How to Plan a 7-Day Budget Trip to Kyoto', author: 'Kenji Sato', date: 'May 14, 2026', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=500&q=80' }
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-24 min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-10"
      >
        <div className="text-center flex flex-col gap-3">
          <span className="px-3 py-1 rounded bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 text-[10px] font-bold uppercase tracking-wider w-fit mx-auto">
            WanderWise Digest
          </span>
          <h1 className="text-4xl font-extrabold text-slate-850 dark:text-white tracking-tight">
            Explorer Chronicles
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-light max-w-md mx-auto">
            Read expert guides, weather notices, and itineraries curated by our global travel community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {posts.map((post, i) => (
            <div key={i} className="glass-panel dark:glass-panel-dark rounded-apple-lg border border-slate-200/40 dark:border-slate-800/40 overflow-hidden shadow-sm hover:shadow-premium transition-all duration-300 flex flex-col">
              <div className="h-44 overflow-hidden relative">
                <img src={post.img} alt={post.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-5 flex-grow flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-bold text-slate-800 dark:text-white text-base leading-snug">{post.title}</h3>
                  <div className="flex gap-4 items-center text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-3">
                    <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> {post.author}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {post.date}</span>
                  </div>
                </div>
                <button className="text-sky-500 font-bold text-xs flex items-center gap-1 hover:text-sky-600 transition-colors mt-2">
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Blog;
