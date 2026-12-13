import React, { useState, useEffect } from 'react';
import './Loader.css';

const Loader = ({ finishLoading }) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const timeout = setTimeout(() => {
      finishLoading();
    }, 650);
    return () => clearTimeout(timeout);
  }, [finishLoading]);

  return (
    <div
      className={`loading-container ${
        isMounted ? 'opacity-100' : 'opacity-0'
      } transition-opacity duration-300 bg-[#FAF7F2] dark:bg-[#090610] fixed inset-0 z-[9999] flex flex-col items-center justify-center`}
    >
      <div className="border border-isaacblue bg-isaacblue/10 px-6 py-4 flex items-center gap-3">
        <span className="font-mono text-lg font-bold tracking-widest text-[var(--text-primary)]">
          [ BOKAMOSO.SEBAKE ]
        </span>
        <span className="inline-block w-2.5 h-5 bg-isaacblue animate-cursor" />
      </div>
      <p className="font-mono text-xs tracking-[0.25em] uppercase text-[var(--text-secondary)] mt-4">
        UNRAVELING PORTFOLIO...
      </p>
    </div>
  );
};

export default Loader;
