import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Loader2 } from 'lucide-react';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
        <div className="glass-panel dark:glass-panel-dark p-8 rounded-apple-lg border border-slate-200/40 dark:border-slate-800/40 shadow-premium flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 text-sky-500 animate-spin" />
          <span className="text-sm font-semibold text-slate-700 dark:text-slate-350">
            Verifying traveler session...
          </span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    // Redirect user to the login screen, preserving source state for redirections
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
