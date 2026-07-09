import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { authService } from '../services/authService';
import { motion } from 'framer-motion';
import { ShieldCheck, ShieldAlert, Loader2, ArrowRight } from 'lucide-react';
import { ASSET_PATHS } from '../constants';

export const VerifyEmail: React.FC = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  const [statusState, setStatusState] = useState<'verifying' | 'success' | 'error'>('verifying');
  const [errorMsg, setErrorMsg] = useState('Invalid or expired verification URL.');

  useEffect(() => {
    const executeEmailVerification = async () => {
      if (!token) {
        setStatusState('error');
        return;
      }

      try {
        // Trigger backend verify email token validation mock
        await authService.verifyEmail(token);
        setStatusState('success');
      } catch (err: unknown) {
        const apiErr = err as { message?: string };
        setErrorMsg(apiErr.message || 'Verification link is expired or invalid.');
        setStatusState('error');
      }
    };
    
    executeEmailVerification();
  }, [token]);

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-16 px-6 relative bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="absolute top-[10%] left-[20%] w-72 h-72 bg-sky-300/10 rounded-full blur-3xl opacity-60"></div>
      <div className="absolute bottom-[10%] right-[20%] w-72 h-72 bg-emerald-355/10 rounded-full blur-3xl opacity-60"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, cubicBezier: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md relative z-10"
      >
        <div className="glass-panel dark:glass-panel-dark rounded-apple-lg border border-slate-200/40 dark:border-slate-800/40 p-8 md:p-10 shadow-premium text-center flex flex-col items-center">
          
          {/* Logo brand */}
          <div className="flex items-center gap-2 text-2xl font-extrabold text-slate-900 dark:text-white mb-8">
            <img src={ASSET_PATHS.LOGO} alt="WanderWise" className="w-6 h-6 object-contain" />
            <span>Wander<span className="text-sky-500">Wise</span></span>
          </div>

          {statusState === 'verifying' && (
            <div className="flex flex-col items-center gap-5 py-6">
              <Loader2 className="w-12 h-12 text-sky-500 animate-spin" />
              <div>
                <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-2">Verifying Email Address</h2>
                <p className="text-xs text-slate-400 font-light">Please hold on while we register your confirmation claims...</p>
              </div>
            </div>
          )}

          {statusState === 'success' && (
            <div className="flex flex-col items-center gap-5 py-4 w-full">
              <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center text-emerald-650 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/30 shadow-sm animate-scale-up">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2 font-sans">Account Activated!</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-light px-2">
                  Your email address has been successfully verified. You are now ready to explore and plan personalized itineraries.
                </p>
              </div>
              <Link
                id="verify-login-redirect-btn"
                to="/login"
                className="premium-button-primary bg-sky-500 hover:bg-sky-600 w-full py-3 mt-4 flex items-center justify-center gap-2"
              >
                <span>Continue to Log In</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}

          {statusState === 'error' && (
            <div className="flex flex-col items-center gap-5 py-4 w-full">
              <div className="w-16 h-16 rounded-full bg-rose-50 dark:bg-rose-955/40 flex items-center justify-center text-rose-600 dark:text-rose-400 border border-rose-100 dark:border-rose-900/30 shadow-sm">
                <ShieldAlert className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2 font-sans">Verification Failed</h2>
                <p className="text-xs text-rose-600 dark:text-rose-400 bg-rose-50/50 dark:bg-rose-950/10 px-4 py-2.5 rounded-apple mt-3 border border-rose-100/30">
                  {errorMsg}
                </p>
              </div>
              <Link
                to="/"
                className="premium-button-secondary dark:premium-button-secondary-dark w-full py-3 mt-4"
              >
                <span>Return to Home</span>
              </Link>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default VerifyEmail;
