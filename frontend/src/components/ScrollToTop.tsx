import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface ScrollToTopProps {
  children: React.ReactNode;
}

export const ScrollToTop: React.FC<ScrollToTopProps> = ({ children }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Reset browser scroll coordinates on path swaps
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant' as ScrollBehavior, // Avoid slow scroll lag on immediate transitions
    });
  }, [pathname]);

  return <>{children}</>;
};

export default ScrollToTop;
