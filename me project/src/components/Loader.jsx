import React, { useState, useEffect } from 'react';
import './Loader.css';

const Loader = ({ finishLoading }) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const timeout = setTimeout(() => {
      finishLoading();
    }, 2500);
    return () => clearTimeout(timeout);
  }, [finishLoading]);

  return (
    <div className={`loading-container ${isMounted ? 'opacity-100' : 'opacity-0'} transition-opacity duration-500 bg-white dark:bg-black fixed inset-0 z-[9999] flex flex-col items-center justify-center`}>
      <div className="loading-logo bg-isaacblue rounded-lg flex items-center justify-center shadow-lg w-32 h-32 animate-[breathing_1.8s_ease-in-out_infinite]">
        <span className="text-white font-bold text-5xl tracking-wider font-sans">BS</span>
      </div>
      <p className="text-base text-isaactext mt-6 font-sans animate-pulse">
        Please wait while the portfolio loads.
      </p>
    </div>
  );
};

export default Loader;
