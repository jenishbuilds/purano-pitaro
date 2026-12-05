'use client';

import { useState, useEffect } from 'react';

export function Loader() {
  const [count, setCount] = useState(1924);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const duration = 1800; // 1.8 seconds
    const startYear = 1924;
    const endYear = 2024;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Easing function (easeOutCubic)
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentYear = Math.round(startYear + (endYear - startYear) * eased);
      
      setCount(currentYear);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        // Finish
        setTimeout(() => setIsVisible(false), 400); // Small pause before fading out
      }
    };

    // Start the animation
    const animationFrame = requestAnimationFrame(step);

    return () => cancelAnimationFrame(animationFrame);
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 z-[99998] bg-[#14110C] text-paper flex flex-col items-center justify-center transition-opacity duration-700 ${
        count === 2024 ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="font-cinzel text-6xl md:text-8xl lg:text-9xl tracking-widest text-[#C9A55B] tabular-nums">
        {count}
      </div>
      
      {/* Progress Line */}
      <div className="w-[280px] max-w-[60vw] h-[1px] bg-[#C9A55B]/20 mt-8 relative overflow-hidden">
        <div 
          className="absolute top-0 left-0 h-full bg-[#C9A55B] transition-all duration-75 ease-linear"
          style={{ width: `${((count - 1924) / 100) * 100}%` }}
        />
      </div>
      
      <div className="mt-6 font-fell-sc text-[11px] tracking-[0.5em] uppercase text-paper/50">
        Purveyors of Antiques
      </div>
    </div>
  );
}