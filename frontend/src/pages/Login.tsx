import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { authService } from '../services/authService';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, Loader2 } from 'lucide-react';
import { ASSET_PATHS } from '../constants';

export const Login: React.FC = () => {
  const { login, isAuthenticated, isLoading } = useAuth();
  
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, isLoading, navigate]);

  const [usernameOrEmail, setUsernameOrEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Retrieve previous URL to redirect after successful authorization
  const from = (location.state as Record<string, { pathname: string }>)?.from?.pathname || '/';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!usernameOrEmail || !password) {
      setErrorMsg('Please enter both your email/username and password.');
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMsg(null);

      // Perform auth login request
      const response = await authService.login(usernameOrEmail, password);
      
      // Store token locally and retrieve profile
      localStorage.setItem('ww_access_token', response.access_token);
      
      // Fetch details of user and trigger context login
      const profile = await authService.getCurrentUser();
      login(response.access_token, profile);

      if (rememberMe) {
        localStorage.setItem('ww_remembered_user', usernameOrEmail);
      } else {
        localStorage.removeItem('ww_remembered_user');
      }

      navigate(from, { replace: true });
    } catch (err: unknown) {
      const apiErr = err as { message?: string };
      setErrorMsg(apiErr.message || 'Incorrect username/email or password.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-16 px-6 relative bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      {/* Background visual graphics */}
      <div className="absolute top-[10%] left-[20%] w-72 h-72 bg-sky-300/10 rounded-full blur-3xl opacity-60"></div>
      <div className="absolute bottom-[10%] right-[20%] w-72 h-72 bg-emerald-350/10 rounded-full blur-3xl opacity-60"></div>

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
            <h2 className="text-2xl font-bold text-slate-850 dark:text-white mt-1">Welcome Back</h2>
            <p className="text-xs text-slate-450 dark:text-slate-400 font-light">Dream. Plan. Explore. Login to view saved itineraries.</p>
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

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Username / Email input */}
            <div>
              <label htmlFor="login-username-input" className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-1.5 ml-1">
                Username or Email
              </label>
              <div className="relative flex items-center">
                <Mail className="absolute left-3 w-4 h-4 text-slate-400" />
                <input
                  id="login-username-input"
                  type="text"
                  placeholder="Enter your email or username"
                  value={usernameOrEmail}
                  onChange={(e) => setUsernameOrEmail(e.target.value)}
                  className="premium-input dark:premium-input-dark pl-10 text-sm"
                  required
                />
              </div>
            </div>

            {/* Password input */}
            <div>
              <div className="flex justify-between items-center mb-1.5 ml-1">
                <label htmlFor="login-password-input" className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400">
                  Password
                </label>
                <Link to="/forgot-password" className="text-[11px] font-bold text-sky-500 hover:text-sky-600 transition-colors">
                  Forgot Password?
                </Link>
              </div>
              <div className="relative flex items-center">
                <Lock className="absolute left-3 w-4 h-4 text-slate-400" />
                <input
                  id="login-password-input"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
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
            </div>

            {/* Remember Me checkbox */}
            <div className="flex items-center gap-2 ml-1">
              <input
                id="remember-me-checkbox"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-sky-500 focus:ring-sky-200"
              />
              <label htmlFor="remember-me-checkbox" className="text-xs text-slate-500 dark:text-slate-400 select-none">
                Remember me on this device
              </label>
            </div>

            {/* Submit btn */}
            <button
              id="login-submit-btn"
              type="submit"
              disabled={isSubmitting}
              className="premium-button-primary bg-sky-500 hover:bg-sky-600 w-full py-3 flex items-center justify-center gap-2 mt-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Logging in...</span>
                </>
              ) : (
                <span>Log In</span>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="h-px bg-slate-200/80 dark:bg-slate-800/80 flex-grow"></div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">or continue with</span>
            <div className="h-px bg-slate-200/80 dark:bg-slate-800/80 flex-grow"></div>
          </div>

          {/* Social Logins */}
          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-apple border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors text-xs font-semibold">
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              <span>Google</span>
            </button>
            <button className="flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-apple border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors text-xs font-semibold">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
              <span>GitHub</span>
            </button>
          </div>

          <div className="mt-8 text-center text-xs text-slate-500">
            Don't have an account?{' '}
            <Link to="/signup" className="font-bold text-sky-500 hover:text-sky-650 transition-colors">
              Sign Up
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
