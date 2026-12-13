import React, { useEffect, useState } from 'react';

/**
 * Right-edge vertical scroll progress track styled as an unraveling yarn thread
 * with stitch checkpoints and current folio page readout.
 */
const YarnScrollProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgress(Math.min(100, Math.max(0, (window.scrollY / max) * 100)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const currentPage = Math.min(5, Math.max(1, Math.ceil((progress / 100) * 5) || 1));

  return (
    <div
      aria-hidden="true"
      className="hidden sm:flex fixed right-2.5 top-24 bottom-8 z-30 flex-col items-center pointer-events-none select-none"
    >
      <span className="font-mono text-[10px] tracking-widest text-isaacblue mb-2 opacity-80">
        PG 0{currentPage}
      </span>
      <div className="relative w-[3px] flex-1 bg-black/10 dark:bg-white/10 overflow-hidden">
        <div
          className="w-full bg-gradient-to-b from-isaacblue via-purple-400 to-yarnRose transition-[height] duration-75"
          style={{ height: `${progress}%` }}
        />
      </div>
      <span className="font-mono text-[10px] text-gray-500 dark:text-gray-400 mt-2">
        {Math.round(progress)}%
      </span>
    </div>
  );
};

export default YarnScrollProgress;
