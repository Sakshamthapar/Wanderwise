import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { authService } from '../services/authService';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Eye, EyeOff, Loader2, Check } from 'lucide-react';
import { ASSET_PATHS } from '../constants';

export const SignUp: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, isLoading, navigate]);

  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [pwdStrength, setPwdStrength] = useState(0); // 0-4 score
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Calculate password strength score on text change
  useEffect(() => {
    if (!password) {
      setPwdStrength(0);
      return;
    }
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    setPwdStrength(score);
  }, [password]);

  const getStrengthColor = () => {
    switch (pwdStrength) {
      case 1:
        return 'bg-red-500';
      case 2:
        return 'bg-orange-500';
      case 3:
        return 'bg-yellow-500';
      case 4:
        return 'bg-emerald-500';
      default:
        return 'bg-slate-200 dark:bg-slate-800';
    }
  };

  const getStrengthLabel = () => {
    switch (pwdStrength) {
      case 1:
        return 'Weak';
      case 2:
        return 'Fair';
      case 3:
        return 'Good';
      case 4:
        return 'Strong';
      default:
        return 'None';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    // Frontend validations
    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }
    if (pwdStrength < 2) {
      setErrorMsg('Please choose a stronger password.');
      return;
    }
    if (!acceptTerms) {
      setErrorMsg('You must accept the terms and conditions to register.');
      return;
    }

    try {
      setIsSubmitting(true);
      
      // Submit registration payload
      await authService.register({
        username,
        email,
        password,
      });

      setSuccessMsg('Account registered successfully! Redirecting to login page...');
      setTimeout(() => {
        navigate('/login');
      }, 2500);
    } catch (err: unknown) {
      const apiErr = err as { message?: string; data?: { detail?: string } };
      setErrorMsg(apiErr.data?.detail || apiErr.message || 'Failed to complete registration.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center py-16 px-6 relative bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="absolute top-[10%] left-[20%] w-72 h-72 bg-sky-300/10 rounded-full blur-3xl opacity-60"></div>
      <div className="absolute bottom-[10%] right-[20%] w-72 h-72 bg-emerald-355/10 rounded-full blur-3xl opacity-60"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, cubicBezier: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md relative z-10"
      >
        <div className="glass-panel dark:glass-panel-dark rounded-apple-lg border border-slate-200/40 dark:border-slate-800/40 p-8 md:p-10 shadow-premium">
          <div className="flex flex-col items-center gap-3 text-center mb-8">
            <Link to="/" className="flex items-center gap-2 text-2xl font-extrabold text-slate-900 dark:text-white">
              <img src={ASSET_PATHS.LOGO} alt="WanderWise" className="w-7 h-7 object-contain" />
              <span>Wander<span className="text-sky-500">Wise</span></span>
            </Link>
            <h2 className="text-2xl font-bold text-slate-850 dark:text-white mt-1">Create Account</h2>
            <p className="text-xs text-slate-450 dark:text-slate-400 font-light">Join WanderWise to build and save AI travel schedules.</p>
          </div>

          {errorMsg && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="px-4 py-3 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/40 rounded-apple text-xs text-rose-600 dark:text-rose-400 mb-6 font-semibold"
            >
              {errorMsg}
            </motion.div>
          )}

          {successMsg && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="px-4 py-3 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 rounded-apple text-xs text-emerald-600 dark:text-emerald-400 mb-6 font-semibold flex items-center gap-2"
            >
              <Check className="w-4 h-4" />
              <span>{successMsg}</span>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Full Name input */}
            <div>
              <label htmlFor="signup-name-input" className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-1 ml-1">
                Full Name
              </label>
              <div className="relative flex items-center">
                <User className="absolute left-3 w-4 h-4 text-slate-400" />
                <input
                  id="signup-name-input"
                  type="text"
                  placeholder="Enter your name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="premium-input dark:premium-input-dark pl-10 text-sm"
                  required
                />
              </div>
            </div>

            {/* Username input */}
            <div>
              <label htmlFor="signup-username-input" className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-1 ml-1">
                Username
              </label>
              <div className="relative flex items-center">
                <User className="absolute left-3 w-4 h-4 text-slate-400" />
                <input
                  id="signup-username-input"
                  type="text"
                  placeholder="Choose username (letters, numbers, dashes)"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="premium-input dark:premium-input-dark pl-10 text-sm"
                  required
                />
              </div>
            </div>

            {/* Email input */}
            <div>
              <label htmlFor="signup-email-input" className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-1 ml-1">
                Email Address
              </label>
              <div className="relative flex items-center">
                <Mail className="absolute left-3 w-4 h-4 text-slate-400" />
                <input
                  id="signup-email-input"
                  type="email"
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="premium-input dark:premium-input-dark pl-10 text-sm"
                  required
                />
              </div>
            </div>

            {/* Password input */}
            <div>
              <label htmlFor="signup-pwd-input" className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-1 ml-1">
                Password
              </label>
              <div className="relative flex items-center">
                <Lock className="absolute left-3 w-4 h-4 text-slate-400" />
                <input
                  id="signup-pwd-input"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="premium-input dark:premium-input-dark pl-10 pr-10 text-sm"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 p-1 text-slate-450 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {/* Password Strength Meter indicator */}
              {password && (
                <div className="mt-2.5 px-1">
                  <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider mb-1">
                    <span className="text-slate-400">Password Strength:</span>
                    <span className={`font-black ${getStrengthColor().replace('bg-', 'text-')}`}>{getStrengthLabel()}</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${getStrengthColor()} transition-all duration-300`}
                      style={{ width: `${(pwdStrength / 4) * 100}%` }}
                    ></div>
                  </div>
                </div>
              )}
            </div>

            {/* Confirm Password input */}
            <div>
              <label htmlFor="signup-confirm-pwd-input" className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-1 ml-1">
                Confirm Password
              </label>
              <div className="relative flex items-center">
                <Lock className="absolute left-3 w-4 h-4 text-slate-400" />
                <input
                  id="signup-confirm-pwd-input"
                  type="password"
                  placeholder="Re-type password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="premium-input dark:premium-input-dark pl-10 text-sm"
                  required
                />
              </div>
            </div>

            {/* Terms and Conditions checkbox */}
            <div className="flex items-start gap-2.5 ml-1 mt-1">
              <input
                id="accept-terms-checkbox"
                type="checkbox"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-sky-500 focus:ring-sky-200 mt-0.5"
                required
              />
              <label htmlFor="accept-terms-checkbox" className="text-xs text-slate-500 dark:text-slate-400 select-none leading-normal">
                I agree to the{' '}
                <span className="font-bold text-sky-500 hover:underline cursor-pointer">Terms of Service</span> and{' '}
                <span className="font-bold text-sky-500 hover:underline cursor-pointer">Privacy Policy</span>.
              </label>
            </div>

            {/* Submit button */}
            <button
              id="signup-submit-btn"
              type="submit"
              disabled={isSubmitting}
              className="premium-button-primary bg-sky-500 hover:bg-sky-600 w-full py-3 flex items-center justify-center gap-2 mt-4"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Creating Account...</span>
                </>
              ) : (
                <span>Sign Up</span>
              )}
            </button>
          </form>

          <div className="mt-8 text-center text-xs text-slate-500">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-sky-500 hover:text-sky-650 transition-colors">
              Log In
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SignUp;
