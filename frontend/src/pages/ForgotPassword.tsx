import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { authService } from '../services/authService';
import { motion } from 'framer-motion';
import { Mail, ArrowLeft, Check, Loader2 } from 'lucide-react';
import { ASSET_PATHS } from '../constants';

export const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setErrorMsg('Please enter your email address.');
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMsg(null);

      // Call auth service
      await authService.forgotPassword(email);
      setIsSuccess(true);
    } catch (err: unknown) {
      const apiErr = err as { message?: string };
      setErrorMsg(apiErr.message || 'Failed to request reset. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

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
        <div className="glass-panel dark:glass-panel-dark rounded-apple-lg border border-slate-200/40 dark:border-slate-800/40 p-8 md:p-10 shadow-premium">
          
          {/* Logo brand */}
          <div className="flex flex-col items-center gap-3 text-center mb-8">
            <Link to="/" className="flex items-center gap-2 text-2xl font-extrabold text-slate-900 dark:text-white">
              <img src={ASSET_PATHS.LOGO} alt="WanderWise" className="w-7 h-7 object-contain" />
              <span>Wander<span className="text-sky-500">Wise</span></span>
            </Link>
            <h2 className="text-2xl font-bold text-slate-850 dark:text-white mt-1">Reset Password</h2>
            <p className="text-xs text-slate-450 dark:text-slate-400 font-light">Enter email to receive a secure password recovery reset link.</p>
          </div>

          {errorMsg && (
            <div className="px-4 py-3 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/40 rounded-apple text-xs text-rose-600 dark:text-rose-400 mb-6 font-semibold animate-fade-in">
              {errorMsg}
            </div>
          )}

          {!isSuccess ? (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Email Input */}
              <div>
                <label htmlFor="forgot-email-input" className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-1.5 ml-1">
                  Email Address
                </label>
                <div className="relative flex items-center">
                  <Mail className="absolute left-3 w-4 h-4 text-slate-400" />
                  <input
                    id="forgot-email-input"
                    type="email"
                    placeholder="Enter your registered email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="premium-input dark:premium-input-dark pl-10 text-sm"
                    required
                  />
                </div>
              </div>

              {/* Submit button */}
              <button
                id="forgot-submit-btn"
                type="submit"
                disabled={isSubmitting}
                className="premium-button-primary bg-sky-500 hover:bg-sky-600 w-full py-3 flex items-center justify-center gap-2 mt-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending Reset Link...</span>
                  </>
                ) : (
                  <span>Send Reset Link</span>
                )}
              </button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-5 text-center py-4"
            >
              {/* Success Badge */}
              <div className="w-14 h-14 rounded-full bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/30">
                <Check className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 dark:text-white mb-2">Check Your Email</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-light">
                  We have dispatched a password recovery instruction code to <strong className="text-slate-700 dark:text-slate-300">{email}</strong> if the user account exists.
                </p>
              </div>
            </motion.div>
          )}

          {/* Back link */}
          <div className="mt-8 text-center">
            <Link to="/login" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-sky-500 transition-colors">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Login</span>
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ForgotPassword;
