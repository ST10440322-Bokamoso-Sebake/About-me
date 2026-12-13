import React from 'react';
import { motion } from 'framer-motion';

/**
 * Wraps a portfolio section with a 3D book page-turn reveal as it scrolls into view,
 * complete with left-spine pivot and subtle fold shadow sweep.
 */
const PageTurnSection = ({ children, pageNumber, label, className = '' }) => {
  return (
    <div className={`book-stage relative ${className}`}>
      <motion.div
        className="book-page origin-left relative"
        initial={{
          opacity: 0,
          rotateY: -14,
          rotateX: 2,
          y: 28,
        }}
        whileInView={{
          opacity: 1,
          rotateY: 0,
          rotateX: 0,
          y: 0,
        }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{
          duration: 0.85,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {/* Subtle page-turn spine shadow that sweeps away as the page opens */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-isaacblue/15 via-purple-500/5 to-transparent z-20"
          initial={{ opacity: 0.9, scaleX: 1.4 }}
          whileInView={{ opacity: 0, scaleX: 0.2 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          style={{ transformOrigin: 'left center' }}
        />

        {pageNumber && (
          <div className="container mx-auto px-4 sm:px-6 md:px-10 max-w-7xl pt-6">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.2em] text-[var(--text-secondary)]">
              <span>{label}</span>
              <span>FOLIO // {pageNumber}</span>
            </div>
          </div>
        )}

        {children}
      </motion.div>
    </div>
  );
};

export default PageTurnSection;
