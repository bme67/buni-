
import React, { useState, useCallback, useEffect, useRef } from 'react';
import StickMan from './components/StickMan';
import LactationButton from './components/LactationButton';
import { MilkState } from './types';

const MAX_MILK_ML = 1000;
const STANDARD_ML_PER_SQUEEZE = 10;
const OILED_ML_PER_SQUEEZE = 30;

const App: React.FC = () => {
  const [state, setState] = useState<MilkState>({
    totalMl: 0,
    pressCount: 0,
    isOverflowing: false,
    isOiled: false,
    isClipped: false,
  });
  const [isDrinking, setIsDrinking] = useState(false);
  const [activeSide, setActiveSide] = useState<'left' | 'right' | null>(null);
  const drinkTimeoutRef = useRef<number | null>(null);

  const handlePress = useCallback((side: 'left' | 'right') => {
    setState(prev => {
      // If clipped, no milk flows
      if (prev.isClipped) {
        return {
          ...prev,
          pressCount: prev.pressCount + 1
        };
      }

      const yieldAmount = prev.isOiled ? OILED_ML_PER_SQUEEZE : STANDARD_ML_PER_SQUEEZE;
      const isAboutToOverflow = prev.totalMl >= MAX_MILK_ML;
      const newMl = Math.min(MAX_MILK_ML, prev.totalMl + yieldAmount);
      
      // Visual feedback for stickman drinking
      setIsDrinking(true);
      setActiveSide(side);
      
      if (drinkTimeoutRef.current) window.clearTimeout(drinkTimeoutRef.current);
      drinkTimeoutRef.current = window.setTimeout(() => {
        setIsDrinking(false);
        setActiveSide(null);
      }, 1000);

      return {
        ...prev,
        totalMl: newMl,
        pressCount: prev.pressCount + 1,
        isOverflowing: isAboutToOverflow
      };
    });
  }, []);

  useEffect(() => {
    if (state.totalMl < MAX_MILK_ML && state.isOverflowing) {
      setState(prev => ({ ...prev, isOverflowing: false }));
    }
  }, [state.totalMl, state.isOverflowing]);

  const toggleOil = () => {
    setState(prev => ({ ...prev, isOiled: !prev.isOiled }));
  };

  const toggleClips = () => {
    setState(prev => ({ ...prev, isClipped: !prev.isClipped }));
  };

  const resetConsumption = () => {
    setState(prev => ({
      ...prev,
      totalMl: 0,
      pressCount: 0,
      isOverflowing: false,
    }));
  };

  const fillPercentage = (state.totalMl / MAX_MILK_ML) * 100;

  return (
    <div className="flex flex-col items-center justify-between min-h-screen py-12 bg-[#0a1128] text-[#e2e8f0]">
      {/* Header - BUNI Branding */}
      <header className="text-center opacity-90">
        <h1 className="text-4xl font-black tracking-[0.6em] uppercase text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">BUNI</h1>
        <p className="text-[10px] tracking-[0.5em] uppercase mt-2 text-slate-500 font-bold">Flow Intake Monitor</p>
      </header>

      {/* Main Interaction Area */}
      <main className="flex flex-col items-center gap-4 w-full max-w-lg">
        
        {/* The Body Silhouette and Collectors */}
        <div className="relative w-full flex justify-center py-4">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[450px] h-[300px] bg-[#f8d5c2]/10 rounded-[150px] blur-[100px] opacity-[0.1] pointer-events-none"></div>
          
          <div className="relative flex flex-row items-end gap-16 md:gap-24 z-10">
            <LactationButton 
              onPress={() => handlePress('left')} 
              disabled={false} 
              isOiled={state.isOiled} 
              isClipped={state.isClipped} 
            />
            <LactationButton 
              onPress={() => handlePress('right')} 
              disabled={false} 
              isOiled={state.isOiled} 
              isClipped={state.isClipped} 
            />
          </div>
        </div>

        {/* The Consumer (Stick Man) */}
        <div className="flex flex-col items-center gap-6 mt-4 relative w-full h-[220px]">
          <StickMan 
            fillPercentage={fillPercentage} 
            isDrinking={isDrinking}
            activeSide={activeSide}
            isClipped={state.isClipped}
          />
        </div>

        {/* Intake Display & Controls Container */}
        <div className="flex flex-col items-center gap-6">
          <div className="flex flex-col items-center gap-1">
            <span className="text-[10px] uppercase tracking-[0.3em] opacity-40 text-slate-400">Total Intake</span>
            <div className="text-6xl font-extralight tracking-tighter tabular-nums text-white">
              {state.totalMl}<span className="text-sm ml-1 opacity-40 font-medium tracking-normal uppercase">ml</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleOil}
              className={`
                w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 border
                ${state.isOiled 
                  ? 'bg-amber-400 border-amber-300 text-white shadow-[0_0_30px_rgba(251,191,36,0.3)]' 
                  : 'bg-white/5 border-white/10 text-amber-200/50 hover:bg-white/10'}
              `}
              title="Apply Natural Oil"
            >
              <span className={`text-xl ${state.isOiled ? 'animate-pulse' : ''}`}>✨</span>
            </button>

            <button 
              onClick={toggleClips}
              className={`
                w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 border
                ${state.isClipped 
                  ? 'bg-slate-400 border-slate-300 text-white shadow-lg' 
                  : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'}
              `}
              title="Apply Metal Clips"
            >
              <span className="text-xl">🖇️</span>
            </button>
            
            <button 
              onClick={resetConsumption}
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-500 hover:text-red-400 hover:bg-white/10 transition-all"
              title="Reset Consumption"
            >
              <span className="text-xl">↺</span>
            </button>
          </div>

          {state.isClipped && (
            <span className="text-[9px] uppercase tracking-[0.2em] text-amber-500 animate-pulse font-black">
              STALL ACTIVE • NO INTAKE
            </span>
          )}
        </div>
      </main>

      {/* Discrete Footer Info */}
      <footer className="text-center">
        <div className="flex items-center gap-4 text-[9px] uppercase tracking-[0.4em] opacity-30 text-slate-400">
          <span>{state.pressCount} Squeezes</span>
          <span className="w-1.5 h-1.5 bg-slate-700 rounded-full"></span>
          <span>BUNI Core System</span>
        </div>
      </footer>

      {/* Full Capacity Alert */}
      {state.isOverflowing && (
        <div className="fixed inset-0 pointer-events-none flex items-center justify-center z-50">
          <div className="bg-white/10 backdrop-blur-xl text-white border border-white/20 px-10 py-5 rounded-3xl font-bold text-xs uppercase tracking-[0.3em] animate-pulse">
            Consumer is Satisfied
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
