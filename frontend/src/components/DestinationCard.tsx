import React from 'react';
import { Star, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

interface DestinationCardProps {
  title: string;
  location: string;
  rating: number;
  reviewsCount: string;
  description: string;
  image: string;
  budget: string;
}

export const DestinationCard: React.FC<DestinationCardProps> = ({
  title,
  location,
  rating,
  reviewsCount,
  description,
  image,
  budget,
}) => {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4, cubicBezier: [0.16, 1, 0.3, 1] }}
      className="group glass-panel dark:glass-panel-dark rounded-apple-lg overflow-hidden border border-slate-200/40 dark:border-slate-800/40 shadow-sm hover:shadow-premium transition-all duration-300"
    >
      {/* Visual Overlay Image Header */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
        <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-md rounded-full flex items-center gap-1 text-[11px] font-bold text-slate-800 shadow-sm">
          <MapPin className="w-3.5 h-3.5 text-sky-500" />
          <span>{location}</span>
        </div>
      </div>

      {/* Details Container */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-sky-500 transition-colors">
            {title}
          </h3>
          <div className="flex items-center gap-1 px-2.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 text-xs font-extrabold flex-shrink-0">
            <Star className="w-3 h-3 fill-current text-amber-500" />
            <span>{rating} ({reviewsCount})</span>
          </div>
        </div>

        <p className="text-slate-500 dark:text-slate-400 text-[13px] leading-relaxed mb-4 line-clamp-2">
          {description}
        </p>

        <div className="h-px bg-slate-100 dark:bg-slate-900 mb-4"></div>

        <div className="flex justify-between items-center text-xs">
          <span className="text-slate-400 dark:text-slate-400 font-medium">Estimated Budget</span>
          <span className="font-extrabold text-slate-800 dark:text-sky-400 text-sm">{budget}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default DestinationCard;
