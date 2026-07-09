import React from 'react';
import { ASSET_PATHS } from '../constants';
import { Facebook, Twitter, Instagram, Youtube, Mail, ArrowRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const companyLinks = ['About Us', 'Careers', 'Press', 'Policies'];
  const supportLinks = ['Help Center', 'Contact Us', 'FAQs', 'Trust & Safety'];
  const exploreLinks = ['Destinations', 'AI Planner', 'Blog', 'Travel Guides'];

  return (
    <footer className="border-t border-slate-100 dark:border-slate-900 bg-white dark:bg-slate-950 py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10">
        
        {/* Brand & Newsletter block */}
        <div className="md:col-span-4 flex flex-col gap-5">
          <div className="flex items-center gap-2.5 text-xl font-extrabold text-slate-900 dark:text-white font-sans tracking-tight">
            <img src={ASSET_PATHS.LOGO} alt="WanderWise" className="w-6 h-6 object-contain" />
            <span>Wander<span className="text-sky-500">Wise</span></span>
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-xs font-light leading-relaxed">
            Dream. Plan. Explore. WanderWise is an AI-powered travel companion designed to construct custom, optimized schedules.
          </p>
          
          {/* Newsletter signup form */}
          <div className="mt-2 flex flex-col gap-2">
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Stay updated on travel guides</span>
            <div className="flex glass-panel dark:glass-panel-dark rounded-apple border border-slate-200 dark:border-slate-850 p-1.5 items-center w-full max-w-sm">
              <Mail className="w-4 h-4 text-slate-400 ml-2" />
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-transparent border-0 outline-none text-xs text-slate-800 dark:text-slate-200 px-2"
              />
              <button className="p-2 bg-sky-500 hover:bg-sky-600 text-white rounded-apple">
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Links Column 1 */}
        <div className="md:col-span-2 flex flex-col gap-4">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200">Company</h4>
          <ul className="flex flex-col gap-2.5 text-xs text-slate-450 dark:text-slate-400 font-light">
            {companyLinks.map((link) => (
              <li key={link} className="hover:text-sky-500 dark:hover:text-sky-400 cursor-pointer transition-colors">
                {link}
              </li>
            ))}
          </ul>
        </div>

        {/* Links Column 2 */}
        <div className="md:col-span-2 flex flex-col gap-4">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200">Support</h4>
          <ul className="flex flex-col gap-2.5 text-xs text-slate-450 dark:text-slate-400 font-light">
            {supportLinks.map((link) => (
              <li key={link} className="hover:text-sky-500 dark:hover:text-sky-400 cursor-pointer transition-colors">
                {link}
              </li>
            ))}
          </ul>
        </div>

        {/* Links Column 3 */}
        <div className="md:col-span-2 flex flex-col gap-4">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200">Explore</h4>
          <ul className="flex flex-col gap-2.5 text-xs text-slate-450 dark:text-slate-400 font-light">
            {exploreLinks.map((link) => (
              <li key={link} className="hover:text-sky-500 dark:hover:text-sky-400 cursor-pointer transition-colors">
                {link}
              </li>
            ))}
          </ul>
        </div>

        {/* App Download and Socials block */}
        <div className="md:col-span-2 flex flex-col gap-6">
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200 mb-3">Download Our App</h4>
            <div className="flex flex-col gap-2">
              <a href="#" className="inline-block hover:opacity-90 transition-opacity">
                <img
                  src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                  alt="Download on App Store"
                  className="h-9 w-auto object-contain"
                />
              </a>
              <a href="#" className="inline-block hover:opacity-90 transition-opacity">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                  alt="Get it on Google Play"
                  className="h-9 w-auto object-contain"
                />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200 mb-3">Stay Connected</h4>
            <div className="flex gap-4 text-slate-400 dark:text-slate-400">
              <a href="#" className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors"><Facebook className="w-4 h-4" /></a>
              <a href="#" className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors"><Twitter className="w-4 h-4" /></a>
              <a href="#" className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors"><Instagram className="w-4 h-4" /></a>
              <a href="#" className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors"><Youtube className="w-4 h-4" /></a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto h-px bg-slate-100 dark:bg-slate-900 my-8"></div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-[11px] text-slate-400 font-light gap-2">
        <p>&copy; {new Date().getFullYear()} WanderWise Inc. All rights reserved. Crafted with React + FastAPI.</p>
        <div className="flex gap-4">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
          <span>Cookie Settings</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
