import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { Link } from 'react-router-dom';
import { Compass, Heart, Settings, Award } from 'lucide-react';

export const UserProfile: React.FC = () => {
  const { user } = useAuth();

  if (!user) return null;

  const mockStats = [
    { label: 'Saved Sights', value: '12', icon: <Heart className="w-5 h-5 text-rose-500" /> },
    { label: 'Planned Trips', value: '4', icon: <Compass className="w-5 h-5 text-sky-500" /> },
    { label: 'Active Guides', value: '2', icon: <Award className="w-5 h-5 text-emerald-500" /> },
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-16 animate-fade-in-up">
      {/* Profile Header panel */}
      <div className="glass-panel dark:glass-panel-dark rounded-apple-lg border border-slate-200/40 dark:border-slate-800/40 p-8 md:p-10 shadow-premium flex flex-col md:flex-row gap-8 items-center md:items-start mb-8">
        <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-sky-400 to-emerald-400 flex items-center justify-center text-white font-extrabold text-3xl shadow-md border-4 border-white dark:border-slate-850">
          <span>{user.username.charAt(0).toUpperCase()}</span>
        </div>
        
        <div className="flex-grow text-center md:text-left flex flex-col gap-2">
          <div className="flex flex-col md:flex-row md:items-center gap-2">
            <h1 className="text-3xl font-extrabold text-slate-850 dark:text-white leading-none">
              {user.username}
            </h1>
            <span className="px-2.5 py-0.5 rounded bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 text-[10px] font-bold uppercase tracking-wider w-fit mx-auto md:mx-0">
              Verified Traveler
            </span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-light">
            {user.email}
          </p>
          <p className="text-xs text-slate-400 leading-relaxed font-light mt-1">
            Joined WanderWise in {new Date(user.created_at || Date.now()).toLocaleString('en-US', { month: 'long', year: 'numeric' })}. Explorer profile active.
          </p>
        </div>
      </div>

      {/* Stats row Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {mockStats.map((stat, i) => (
          <div key={i} className="glass-panel dark:glass-panel-dark p-6 rounded-apple border border-slate-200/40 dark:border-slate-800/40 flex items-center gap-4 shadow-sm">
            <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-apple">
              {stat.icon}
            </div>
            <div>
              <span className="block text-2xl font-black text-slate-800 dark:text-white">
                {stat.value}
              </span>
              <span className="text-xs text-slate-450 dark:text-slate-400 font-semibold uppercase tracking-wider">
                {stat.label}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Account Settings details list */}
      <div className="glass-panel dark:glass-panel-dark rounded-apple-lg border border-slate-200/40 dark:border-slate-800/40 p-8 shadow-premium">
        <h2 className="text-xl font-bold text-slate-850 dark:text-white mb-6 flex items-center gap-2.5">
          <Settings className="w-5 h-5 text-slate-400" />
          <span>Account Settings & Safety</span>
        </h2>
        
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center py-3 border-b border-slate-100 dark:border-slate-850/80">
            <div>
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-250 block">MFA Verification</span>
              <span className="text-[11px] text-slate-400">Add an extra layer of access credentials safety</span>
            </div>
            <button className="premium-button-secondary dark:premium-button-secondary-dark py-2 px-4 text-xs font-bold">
              Enable
            </button>
          </div>
          
          <div className="flex justify-between items-center py-3 border-b border-slate-100 dark:border-slate-850/80">
            <div>
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-250 block">Reset Password</span>
              <span className="text-[11px] text-slate-400">Change your login access parameters</span>
            </div>
            <Link to="/forgot-password" className="premium-button-secondary dark:premium-button-secondary-dark py-2 px-4 text-xs font-bold">
              Modify
            </Link>
          </div>

          <div className="flex justify-between items-center py-3">
            <div>
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-250 block">GDPR Travel Logs</span>
              <span className="text-[11px] text-slate-400">Download a full catalog copy of your saved coordinates</span>
            </div>
            <button className="premium-button-secondary dark:premium-button-secondary-dark py-2 px-4 text-xs font-bold">
              Export
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
