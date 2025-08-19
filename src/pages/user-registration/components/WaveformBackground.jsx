import React from 'react';

const WaveformBackground = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-5">
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--color-primary)" />
            <stop offset="50%" stopColor="var(--color-secondary)" />
            <stop offset="100%" stopColor="var(--color-accent)" />
          </linearGradient>
        </defs>
        
        {/* Animated Waveform Paths */}
        <g fill="url(#waveGradient)">
          {/* Wave 1 */}
          <path d="M0,400 Q150,350 300,400 T600,400 T900,400 T1200,400 L1200,450 Q900,500 600,450 T0,450 Z">
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0,0; 100,0; 0,0"
              dur="8s"
              repeatCount="indefinite"
            />
          </path>
          
          {/* Wave 2 */}
          <path d="M0,300 Q200,250 400,300 T800,300 T1200,300 L1200,350 Q800,400 400,350 T0,350 Z">
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0,0; -150,0; 0,0"
              dur="12s"
              repeatCount="indefinite"
            />
          </path>
          
          {/* Wave 3 */}
          <path d="M0,500 Q250,450 500,500 T1000,500 T1200,500 L1200,550 Q1000,600 500,550 T0,550 Z">
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0,0; 75,0; 0,0"
              dur="10s"
              repeatCount="indefinite"
            />
          </path>
        </g>
        
        {/* Floating Music Notes */}
        <g fill="var(--color-primary)" opacity="0.3">
          <circle cx="100" cy="200" r="3">
            <animate attributeName="cy" values="200;150;200" dur="6s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.3;0.6;0.3" dur="6s" repeatCount="indefinite" />
          </circle>
          <circle cx="300" cy="600" r="2">
            <animate attributeName="cy" values="600;550;600" dur="8s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.2;0.5;0.2" dur="8s" repeatCount="indefinite" />
          </circle>
          <circle cx="800" cy="150" r="4">
            <animate attributeName="cy" values="150;100;150" dur="7s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.4;0.7;0.4" dur="7s" repeatCount="indefinite" />
          </circle>
          <circle cx="1000" cy="650" r="3">
            <animate attributeName="cy" values="650;600;650" dur="9s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.3;0.6;0.3" dur="9s" repeatCount="indefinite" />
          </circle>
        </g>
      </svg>
    </div>
  );
};

export default WaveformBackground;