import React, { useState } from 'react';
import BetInput from '../../components/UI/BetInput';
import { useCasinoStore } from '../../store/useCasinoStore';

const Dice = () => {
  const [rollOver, setRollOver] = useState(50.50);
  const [result, setResult] = useState(null);
  const [isRolling, setIsRolling] = useState(false);
  const { placeBet, betAmount } = useCasinoStore();

  const winChance = 99.99 - rollOver;
  const multiplier = 99 / winChance;

  const handleRoll = () => {
    setIsRolling(true);
    setResult(null);

    // Simulate instant roll
    setTimeout(() => {
      const finalResult = Number((Math.random() * 100).toFixed(2));
      const win = finalResult > rollOver;
      setResult({ val: finalResult, win });
      setIsRolling(false);
      placeBet('Dice', { win, multiplier, payout: win ? betAmount * multiplier : 0 });
    }, 100);

    return { win: false, multiplier: 0, payout: 0 };
  };

  return (
    <div className="flex flex-col lg:flex-row max-w-6xl mx-auto mt-4 bg-bg-card rounded-lg shadow-xl overflow-hidden min-h-[600px]">
      
      {/* Left Panel */}
      <BetInput 
        onPlaceBet={handleRoll} 
        winChance={winChance} 
        payoutMultiplier={multiplier}
        isGameActive={isRolling}
      />

      {/* Game Area */}
      <div className="flex-1 flex flex-col relative p-8">
        
        {/* Main Slider Area */}
        <div className="flex-1 flex flex-col items-center justify-center relative w-full max-w-3xl mx-auto mt-16">
          
          {/* Last Result Popup/Tooltip overlay could go here, but keeping it simple */}
          {result && (
            <div className={`absolute top-0 -mt-16 text-3xl font-bold ${result.win ? 'text-accent-green' : 'text-accent-red'}`}>
              {result.val.toFixed(2)}
            </div>
          )}

          {/* Slider Labels */}
          <div className="flex justify-between w-full px-4 mb-4 text-white font-bold text-sm">
            <span>0</span>
            <span>25</span>
            <span>50</span>
            <span>75</span>
            <span>100</span>
          </div>

          {/* Slider Track */}
          <div className="relative w-full h-4 bg-bg-main rounded-full flex items-center shadow-inner">
            <div 
              className="absolute left-1 h-2 bg-accent-red rounded-l-full"
              style={{ width: `calc(${rollOver}% - 4px)` }}
            ></div>
            <div 
              className="absolute right-1 h-2 bg-accent-green rounded-r-full"
              style={{ width: `calc(${100 - rollOver}% - 4px)` }}
            ></div>

            {/* Slider Input */}
            <input 
              type="range" 
              min="2" 
              max="98" 
              step="0.01" 
              value={rollOver}
              onChange={(e) => setRollOver(parseFloat(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              disabled={isRolling}
            />

            {/* Stake-style Thumb */}
            <div 
              className="absolute w-8 h-10 -ml-4 bg-bg-button rounded shadow flex flex-row items-center justify-center gap-[2px] pointer-events-none z-0 hover:bg-bg-button-hover transition-colors"
              style={{ left: `${rollOver}%` }}
            >
              <div className="w-[2px] h-4 bg-white/50 rounded-full"></div>
              <div className="w-[2px] h-4 bg-white/50 rounded-full"></div>
              <div className="w-[2px] h-4 bg-white/50 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Bottom Inputs Area */}
        <div className="mt-auto bg-bg-panel p-2 rounded flex flex-col md:flex-row gap-2 items-center">
          
          {/* Multiplier */}
          <div className="flex-1 w-full bg-bg-input rounded p-2 flex items-center">
            <div className="flex flex-col flex-1">
              <span className="text-[10px] text-text-muted font-bold uppercase mb-1">Multiplier</span>
              <input 
                type="text" 
                readOnly 
                value={multiplier.toFixed(4)} 
                className="bg-transparent border-none text-white font-bold text-sm outline-none"
              />
            </div>
            <span className="text-text-muted font-bold ml-2">×</span>
          </div>

          {/* Roll Over */}
          <div className="flex-1 w-full bg-bg-input rounded p-2 flex items-center border border-border">
            <div className="flex flex-col flex-1">
              <span className="text-[10px] text-text-muted font-bold uppercase mb-1">Roll Over</span>
              <input 
                type="number" 
                value={rollOver} 
                onChange={(e) => setRollOver(parseFloat(e.target.value))}
                className="bg-transparent border-none text-white font-bold text-sm outline-none"
                step="0.01"
              />
            </div>
            <button className="text-text-muted hover:text-white transition-colors">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"></path><path d="M21 3v5h-5"></path></svg>
            </button>
          </div>

          {/* Win Chance */}
          <div className="flex-1 w-full bg-bg-input rounded p-2 flex items-center">
            <div className="flex flex-col flex-1">
              <span className="text-[10px] text-text-muted font-bold uppercase mb-1">Win Chance</span>
              <input 
                type="text" 
                readOnly 
                value={winChance.toFixed(4)} 
                className="bg-transparent border-none text-white font-bold text-sm outline-none"
              />
            </div>
            <span className="text-text-muted font-bold ml-2">%</span>
          </div>

        </div>

        {/* Footer */}
        <div className="absolute bottom-4 right-4 left-4 flex justify-between items-center text-text-muted text-sm font-semibold pointer-events-none">
          <div className="flex items-center gap-2">
            {/* Fake Stake Logo */}
            <span className="font-bold text-white text-lg tracking-tight italic">RollzyBet</span>
          </div>
          <div className="flex items-center gap-1 bg-bg-panel px-3 py-1.5 rounded pointer-events-auto cursor-pointer hover:bg-border transition-colors">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 12l2 2 4-4"></path><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path></svg>
            <span>Fairness</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dice;
