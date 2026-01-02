
import React, { useState } from 'react';

interface LactationButtonProps {
  onPress: () => void;
  disabled: boolean;
  isOiled: boolean;
  isClipped: boolean;
}

const LactationButton: React.FC<LactationButtonProps> = ({ onPress, disabled, isOiled, isClipped }) => {
  const [isPressed, setIsPressed] = useState(false);
  const [drops, setDrops] = useState<{ id: number; delay: number; x: number; size: number }[]>([]);
  const [dropCounter, setDropCounter] = useState(0);

  const handleInteraction = () => {
    if (disabled) return;
    
    if ('vibrate' in navigator) {
      if (isClipped) {
        navigator.vibrate([20, 10, 20]); // Dull block sensation
      } else {
        navigator.vibrate(isOiled ? 60 : 40);
      }
    }
    
    setIsPressed(true);
    onPress();

    // Only show drops if not clipped
    if (!isClipped) {
      const newDropId = dropCounter;
      const dropCount = isOiled ? 5 : 2;
      const dropSize = isOiled ? 14 : 10;
      
      const newDrops = Array.from({ length: dropCount }).map((_, i) => ({
        id: newDropId + i,
        delay: i * 0.05,
        x: (i - (dropCount - 1) / 2) * (isOiled ? 8 : 6),
        size: dropSize
      }));
      
      setDrops(prev => [...prev, ...newDrops]);
      setDropCounter(prev => prev + dropCount);

      setTimeout(() => {
        setDrops(prev => prev.filter(d => !newDrops.find(nd => nd.id === d.id)));
      }, 1000);
    }

    setTimeout(() => setIsPressed(false), 150);
  };

  return (
    <div className="flex flex-col items-center gap-1 relative">
      {/* Falling Milk Drops */}
      {!isClipped && (
        <div className="absolute inset-x-0 top-1/2 pointer-events-none z-20 flex justify-center">
          {drops.map((drop) => (
            <div
              key={drop.id}
              className={`absolute rounded-full animate-fall ${isOiled ? 'bg-[#fffdec] opacity-90' : 'bg-white'}`}
              style={{
                width: `${drop.size}px`,
                height: `${drop.size}px`,
                left: `calc(50% + ${drop.x}px)`,
                animationDelay: `${drop.delay}s`,
                boxShadow: isOiled ? '0 0 8px rgba(251,191,36,0.3)' : '0 2px 4px rgba(0,0,0,0.1)'
              } as React.CSSProperties}
            />
          ))}
        </div>
      )}

      <button
        onClick={handleInteraction}
        disabled={disabled}
        className={`
          relative w-36 h-36 rounded-full 
          transition-all duration-500 active:scale-95
          group z-10 overflow-hidden border border-white/5
          ${isOiled 
            ? 'bg-gradient-to-br from-[#f8d5c2] to-[#e6b89c] shadow-[0_15px_40px_rgba(248,213,194,0.15)]' 
            : 'bg-[#f8d5c2] shadow-[0_8px_30px_rgba(0,0,0,0.15)]'}
          ${disabled ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer hover:brightness-105'}
          ${isPressed ? 'scale-90 opacity-90' : ''}
        `}
      >
        {/* Subtle Oiled Shimmer Overlay */}
        {isOiled && !isClipped && (
          <div className="absolute inset-0 pointer-events-none opacity-40">
             <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent -skew-x-12 translate-x-[-200%] animate-[sweep_4s_infinite_linear]"></div>
          </div>
        )}
        
        {/* Realistic Dark Nipple with Pore */}
        <div className={`
          w-10 h-10 rounded-full bg-[#3d1e0a] shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)] transition-all duration-700
          flex items-center justify-center relative z-20 mx-auto
          ${isOiled ? 'scale-110 ring-4 ring-white/10' : ''}
          ${isClipped ? 'brightness-75 saturate-50' : ''}
        `}>
            {/* The Pore Detail */}
            <div className="w-2.5 h-2.5 rounded-full bg-[#1a0c04] flex items-center justify-center">
              <div className="w-0.5 h-0.5 rounded-full bg-black/40"></div>
            </div>
            
            {/* Subtle Shine/Highlight */}
            <div className="absolute top-1 right-1.5 w-2 h-2 bg-white/10 rounded-full blur-[0.5px]"></div>
        </div>

        {/* Realistic Metal Clip Overlay (Matching User Image) */}
        {isClipped && (
          <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none drop-shadow-xl animate-in fade-in zoom-in duration-300">
            {/* The Metal Clip SVG representation */}
            <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="rotate-[45deg]">
              {/* Upper Lever */}
              <path d="M40 50L10 20C10 20 20 10 30 10L60 40L40 50Z" fill="url(#metal_grad)" stroke="#94a3b8" strokeWidth="0.5" />
              {/* Lower Lever */}
              <path d="M40 50L10 80C10 80 20 90 30 90L60 60L40 50Z" fill="url(#metal_grad)" stroke="#94a3b8" strokeWidth="0.5" />
              
              {/* The "Head" Clamping part */}
              <path d="M60 40L85 30C90 28 95 35 90 40L75 50L90 60C95 65 90 72 85 70L60 60L60 40Z" fill="url(#metal_grad)" stroke="#94a3b8" strokeWidth="1" />
              
              {/* Spring Ring */}
              <circle cx="48" cy="50" r="16" stroke="#cbd5e1" strokeWidth="2.5" fill="none" opacity="0.8" />
              <circle cx="48" cy="50" r="14" stroke="#94a3b8" strokeWidth="0.5" fill="none" />
              
              {/* Pivot Rivet */}
              <circle cx="48" cy="50" r="3" fill="#cbd5e1" stroke="#64748b" strokeWidth="0.5" />

              <defs>
                <linearGradient id="metal_grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#e2e8f0" />
                  <stop offset="50%" stopColor="#94a3b8" />
                  <stop offset="100%" stopColor="#f8fafc" />
                </linearGradient>
              </defs>
            </svg>
            
            {/* Visual indication of pressure on the nipple */}
            <div className="absolute w-12 h-4 bg-black/10 blur-[4px] rounded-full rotate-45 translate-x-2 translate-y-2"></div>
          </div>
        )}
      </button>

      <style>{`
        @keyframes sweep {
          0% { transform: translateX(-200%) skewX(-20deg); }
          25% { transform: translateX(200%) skewX(-20deg); }
          100% { transform: translateX(200%) skewX(-20deg); }
        }
        @keyframes fall {
          0% {
            opacity: 1;
            transform: translateY(10px) scale(0.8);
          }
          10% {
            transform: translateY(20px) scale(1.2, 0.8);
          }
          100% {
            opacity: 0;
            transform: translateY(300px) scale(1);
          }
        }
        .animate-fall {
          animation: fall 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }
      `}</style>
    </div>
  );
};

export default LactationButton;
