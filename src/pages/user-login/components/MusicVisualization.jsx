import React, { useEffect, useState } from 'react';

const MusicVisualization = () => {
  const [bars, setBars] = useState([]);

  useEffect(() => {
    // Generate random heights for visualization bars
    const generateBars = () => {
      const newBars = Array.from({ length: 40 }, () => ({
        height: Math.random() * 100 + 20,
        animationDelay: Math.random() * 2
      }));
      setBars(newBars);
    };

    generateBars();
    const interval = setInterval(generateBars, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden opacity-5">
      <div className="flex items-end justify-center h-full space-x-1 px-4">
        {bars?.map((bar, index) => (
          <div
            key={index}
            className="bg-primary rounded-t-sm transition-all duration-1000 ease-in-out"
            style={{
              width: '4px',
              height: `${bar?.height}%`,
              animationDelay: `${bar?.animationDelay}s`
            }}
          />
        ))}
      </div>
      {/* Floating music notes */}
      <div className="absolute top-1/4 left-1/4 animate-bounce">
        <div className="w-8 h-8 bg-secondary rounded-full opacity-20" />
      </div>
      <div className="absolute top-1/3 right-1/3 animate-pulse">
        <div className="w-6 h-6 bg-accent rounded-full opacity-15" />
      </div>
      <div className="absolute bottom-1/3 left-1/3 animate-bounce" style={{ animationDelay: '1s' }}>
        <div className="w-4 h-4 bg-primary rounded-full opacity-25" />
      </div>
    </div>
  );
};

export default MusicVisualization;