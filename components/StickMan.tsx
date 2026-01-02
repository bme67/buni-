
import React from 'react';

interface StickManProps {
  fillPercentage: number;
  isDrinking: boolean;
  activeSide: 'left' | 'right' | null;
  isClipped: boolean;
}

const StickMan: React.FC<StickManProps> = ({ fillPercentage, isDrinking, activeSide, isClipped }) => {
  // Map 0-100% to stomach fill
  const stomachScale = 1 + (fillPercentage / 200); 

  // Position logic
  const translateX = activeSide === 'left' ? '-110px' : activeSide === 'right' ? '110px' : '0px';

  return (
    <div 
      className="relative flex flex-col items-center transition-transform duration-500 ease-out"
      style={{ transform: `translateX(${translateX})` }}
    >
      {/* Stick Man SVG */}
      <svg width="120" height="180" viewBox="0 0 100 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-lg overflow-visible">
        {/* Running Animation Styles */}
        <style>{`
          @keyframes runLegs {
            0%, 100% { transform: rotate(0deg); }
            50% { transform: rotate(-15deg); }
          }
          @keyframes runLegsAlt {
            0%, 100% { transform: rotate(0deg); }
            50% { transform: rotate(15deg); }
          }
          @keyframes openMouth {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.3, 1.6); }
          }
          .running-leg {
            animation: runLegs 0.2s infinite ease-in-out;
            transform-origin: 50px 100px;
          }
          .running-leg-alt {
            animation: runLegsAlt 0.2s infinite ease-in-out;
            transform-origin: 50px 100px;
          }
          .mouth-drinking {
            animation: openMouth 0.15s infinite ease-in-out;
            transform-origin: 50px 36px;
          }
        `}</style>

        {/* Head */}
        <circle cx="50" cy="30" r="12" stroke="white" strokeWidth="2" />
        
        {/* Mouth - Reactive: Open wide when drinking, sad when clipped */}
        {isDrinking ? (
          <g className="mouth-drinking">
            <ellipse cx="50" cy="36" rx="5" ry="6" fill="white" />
            <path d="M47 38 Q50 40 53 38" stroke="#f8d5c2" strokeWidth="1" fill="none" /> {/* Subtle happy detail */}
          </g>
        ) : isClipped ? (
          // Sad mouth (downward curve)
          <path d="M43 39 Q50 33 57 39" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" />
        ) : (
          // Normal mouth (upward curve)
          <path d="M43 36 Q50 42 57 36" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" />
        )}
        
        {/* Eyes & Eyebrows */}
        <g>
          {/* Eyebrows */}
          {isClipped ? (
            // Drooping/Sad Eyebrows
            <g stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.8">
              <path d="M42 24 L48 21" /> {/* Left: Sloping up to center */}
              <path d="M58 24 L52 21" /> {/* Right: Sloping up to center */}
            </g>
          ) : isDrinking ? (
             // Happy/Squeezed Eyebrows
             <g stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.9">
                <path d="M42 22 Q46 20 48 22" />
                <path d="M52 22 Q54 20 58 22" />
             </g>
          ) : (
            // Neutral Eyebrows
            <g stroke="white" strokeWidth="1" strokeLinecap="round" opacity="0.4">
              <path d="M43 23 L47 23" />
              <path d="M53 23 L57 23" />
            </g>
          )}

          {/* Eye dots */}
          <circle cx="46" cy="28" r="1.2" fill="white" />
          <circle cx="54" cy="28" r="1.2" fill="white" />
        </g>

        {/* Neck */}
        <line x1="50" y1="42" x2="50" y2="50" stroke="white" strokeWidth="2" />

        {/* Torso */}
        <line x1="50" y1="50" x2="50" y2="100" stroke="white" strokeWidth="2" />
        
        {/* Filling Stomach Circle */}
        <circle 
          cx="50" 
          cy="85" 
          r={10 * stomachScale} 
          fill="white" 
          className="transition-all duration-700 ease-out opacity-80"
          style={{ 
            filter: `blur(${fillPercentage > 0 ? '1px' : '0px'})`,
            opacity: fillPercentage > 0 ? 0.9 : 0
          }} 
        />
        <circle cx="50" cy="85" r="12" stroke="white" strokeWidth="1" strokeDasharray="2 2" opacity="0.3" />

        {/* Arms - Reaching for Milk, or slumped if clipped */}
        <path 
          d={isDrinking ? "M50 55 Q30 30 25 20" : isClipped ? "M50 60 L35 85" : "M50 60 L30 40"} 
          stroke="white" 
          strokeWidth="2" 
          strokeLinecap="round" 
        />
        <path 
          d={isDrinking ? "M50 55 Q70 30 75 20" : isClipped ? "M50 60 L65 85" : "M50 60 L70 40"} 
          stroke="white" 
          strokeWidth="2" 
          strokeLinecap="round" 
        />

        {/* Legs: 2 Long, 1 Middle Short (Vanish when clipped) */}
        <g className={isDrinking ? 'running-leg' : ''}>
          {/* Left Long Leg */}
          <path d="M50 100 L35 145" stroke="white" strokeWidth="2" strokeLinecap="round" />
        </g>
        
        <g className={isDrinking ? 'running-leg-alt' : ''}>
          {/* Right Long Leg */}
          <path d="M50 100 L65 145" stroke="white" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Middle Short Leg - Vanishes when clipped */}
        {!isClipped && (
          <line x1="50" y1="100" x2="50" y2="120" stroke="white" strokeWidth="2" strokeLinecap="round" />
        )}
      </svg>

      {/* Happiness/Sadness Indicator */}
      <div className="absolute -top-8 flex flex-col items-center">
        {isDrinking && (
          <div className="text-xl animate-bounce">😋</div>
        )}
        {isClipped && !isDrinking && (
          <div className="text-lg opacity-60 animate-pulse">😟</div>
        )}
      </div>
      
      {fillPercentage >= 100 && (
        <div className="absolute -top-12 text-xs font-black text-white bg-slate-800 px-3 py-1 rounded-full uppercase tracking-widest border border-white/20">
          Satisfied
        </div>
      )}
    </div>
  );
};

export default StickMan;
