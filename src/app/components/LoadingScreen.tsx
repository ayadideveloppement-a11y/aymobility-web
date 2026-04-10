import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { Logo } from './Logo';
import React from 'react';

/**
 * LoadingScreen - Optimized for performance
 * - Reduced from ~2.5s to ~800ms for better FCP/LCP
 * - Only shown on first visit (sessionStorage)
 * - Fades out quickly once fonts/resources are ready
 */
export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(() => {
    // Skip loading screen on subsequent visits within the same session
    if (typeof window !== 'undefined' && sessionStorage.getItem('aymobility-loaded')) {
      return false;
    }
    return true;
  });

  useEffect(() => {
    if (!isLoading) return;

    // Mark as loaded for this session
    sessionStorage.setItem('aymobility-loaded', 'true');

    // Fast loading: complete in ~600ms max
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 600);

    // Or hide immediately when document is ready
    if (document.readyState === 'complete') {
      setTimeout(() => setIsLoading(false), 300);
    }

    return () => clearTimeout(timer);
  }, [isLoading]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-white"
          role="progressbar"
          aria-label="Chargement de la page"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
          >
            <Logo className="h-10" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
