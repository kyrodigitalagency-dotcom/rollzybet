import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useCasinoStore } from '../../store/useCasinoStore';

const HeadsTails = () => {
  const [selectedSide, setSelectedSide] = useState('heads');
  const [resultRotation, setResultRotation] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [history, setHistory] = useState([]);
  const [mode, setMode] = useState('Manual');
  
  const { placeBet, betAmount, setBetAmount, halfBet, doubleBet } = useCasinoStore();

  const handleBet = () => {
    if (isFlipping || betAmount <= 0) return;
    setIsFlipping(true);

    const win = Math.random() < 0.495;
    const finalSide = win ? selectedSide : (selectedSide === 'heads' ? 'tails' : 'heads');

    // Update rotation target
    const targetRotation = finalSide === 'heads' ? 0 : 180;
    
    setTimeout(() => {
      setResultRotation(targetRotation);
      setIsFlipping(false);
      setHistory(prev => [finalSide, ...prev].slice(0, 18));
      placeBet('HeadsTails', { win, multiplier: 1.98, payout: win ? betAmount * 1.98 : 0 });
    }, 1000); // 1 second flip animation
  };

  const handleRandomPick = () => {
    if (isFlipping) return;
    setSelectedSide(Math.random() > 0.5 ? 'heads' : 'tails');
  };

  const profitOnWin = (betAmount * 1.98) - betAmount;

  return (
    <div className="flex flex-col lg:flex-row max-w-6xl mx-auto mt-4 bg-bg-card rounded-lg shadow-xl overflow-hidden min-h-[600px]">
      
      {/* Left Panel */}
      <div className="flex flex-col w-full md:w-[320px] bg-bg-panel shrink-0 p-4">
        
        {/* Manual / Auto Toggle */}
        <div className="bg-bg-input rounded-full p-1 flex mb-4 w-fit mx-auto lg:mx-0">
          {['Manual', 'Auto'].map(m => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-6 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                mode === m ? 'bg-border text-white' : 'text-text-muted hover:text-white'
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        {/* Bet Amount */}
        <div className="mb-4">
          <div className="flex justify-between items-center">
            <label className="stake-label">Bet Amount</label>
            <span className="text-text-muted text-xs font-semibold mb-1">$0.00</span>
          </div>
          <div className="stake-input-container p-1 pl-0 group">
            <div className="flex items-center w-full px-2">
              <span className="text-text-muted mr-1 font-semibold">$</span>
              <input
                type="number"
                value={betAmount}
                onChange={(e) => setBetAmount(e.target.value)}
                className="stake-input p-0"
                step="0.01"
                min="0"
                disabled={isFlipping}
              />
              <div className="flex items-center text-text-muted">
                <div className="w-4 h-3 bg-blue-500 rounded-sm overflow-hidden flex items-center justify-center opacity-80 mr-2">
                  <div className="w-1 h-1 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
            <div className="flex h-full items-center gap-[1px]">
              <button 
                onClick={halfBet}
                disabled={isFlipping}
                className="h-full px-3 text-xs font-bold text-text-muted bg-bg-panel hover:bg-border transition-colors rounded-sm disabled:opacity-50"
              >
                ½
              </button>
              <button 
                onClick={doubleBet}
                disabled={isFlipping}
                className="h-full px-3 text-xs font-bold text-text-muted bg-bg-panel hover:bg-border transition-colors rounded-sm disabled:opacity-50"
              >
                2×
              </button>
            </div>
          </div>
        </div>

        {/* Bet Button */}
        <button
          onClick={handleBet}
          disabled={isFlipping || betAmount <= 0}
          className="stake-button w-full h-12 text-base mb-4 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isFlipping ? 'Flipping...' : 'Bet'}
        </button>

        {/* Random Pick */}
        <button 
          onClick={handleRandomPick}
          disabled={isFlipping}
          className="w-full h-10 bg-bg-input rounded hover:bg-border transition-colors text-text-muted font-bold text-sm mb-4 disabled:opacity-50"
        >
          Random Pick
        </button>

        {/* Heads / Tails Selection */}
        <div className="flex gap-2 mb-4">
          <button 
            onClick={() => setSelectedSide('heads')}
            disabled={isFlipping}
            className={`flex-1 flex items-center justify-center gap-2 h-10 rounded font-bold text-sm transition-colors border-2 ${
              selectedSide === 'heads' 
                ? 'bg-border text-white border-transparent' 
                : 'bg-bg-input text-text-muted border-transparent hover:border-border'
            }`}
          >
            Heads <span className="w-3 h-3 rounded-full bg-yellow-500 inline-block shadow-[0_0_5px_rgba(234,179,8,0.5)]"></span>
          </button>
          <button 
            onClick={() => setSelectedSide('tails')}
            disabled={isFlipping}
            className={`flex-1 flex items-center justify-center gap-2 h-10 rounded font-bold text-sm transition-colors border-2 ${
              selectedSide === 'tails' 
                ? 'bg-border text-white border-transparent' 
                : 'bg-bg-input text-text-muted border-transparent hover:border-border'
            }`}
          >
            Tails <span className="w-3 h-3 bg-purple-500 inline-block rotate-45 shadow-[0_0_5px_rgba(168,85,247,0.5)]"></span>
          </button>
        </div>

        {/* Total Profit */}
        <div className="mb-4 mt-auto">
          <label className="stake-label">Total Profit (1.98×)</label>
          <div className="stake-input-container">
            <div className="flex items-center w-full px-3">
              <span className="text-text-muted mr-1 font-semibold">$</span>
              <input
                type="text"
                readOnly
                value={profitOnWin > 0 ? profitOnWin.toFixed(2) : "0.00"}
                className="stake-input p-0"
              />
              <div className="flex items-center text-text-muted ml-2">
                <div className="w-4 h-3 bg-blue-500 rounded-sm overflow-hidden flex items-center justify-center opacity-80">
                  <div className="w-1 h-1 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Game Area */}
      <div className="flex-1 flex flex-col p-8 relative items-center justify-center">
        
        {/* Coin Wrapper with Perspective */}
        <div className="relative w-48 h-48" style={{ perspective: '1000px' }}>
          <motion.div
            className="w-full h-full relative flex items-center justify-center"
            style={{ transformStyle: 'preserve-3d' }}
            animate={{ rotateY: isFlipping ? resultRotation + 1080 : resultRotation }}
            transition={{ duration: isFlipping ? 1 : 0.3, ease: isFlipping ? "easeInOut" : "easeOut" }}
          >
            {/* Heads Face (Orange Circle Ring) */}
            <div 
              className="absolute inset-0 rounded-full border-[40px] border-orange-500 flex items-center justify-center bg-transparent drop-shadow-xl"
              style={{ backfaceVisibility: 'hidden' }}
            >
              <div className="w-full h-full rounded-full shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]"></div>
            </div>
            
            {/* Tails Face (Purple Diamond Ring) */}
            <div 
              className="absolute inset-0 flex items-center justify-center bg-transparent"
              style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
            >
               <div className="w-[136px] h-[136px] border-[30px] border-purple-500 rotate-45 drop-shadow-xl relative">
                 <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]"></div>
               </div>
            </div>
          </motion.div>
        </div>

        {/* History Area */}
        <div className="absolute bottom-4 left-4 right-4 bg-bg-panel rounded p-3 border border-border">
          <div className="text-text-muted text-xs font-bold mb-2">History</div>
          <div className="flex gap-1 overflow-hidden h-8">
            {Array.from({ length: 18 }).map((_, i) => {
              const h = history[i];
              return (
                <div key={i} className="flex-1 max-w-[40px] h-full bg-bg-input rounded-sm flex items-center justify-center">
                  {h && (
                    h === 'heads' 
                      ? <div className="w-2.5 h-2.5 rounded-full bg-yellow-500 shadow-[0_0_3px_rgba(234,179,8,0.8)]"></div>
                      : <div className="w-2.5 h-2.5 bg-purple-500 rotate-45 shadow-[0_0_3px_rgba(168,85,247,0.8)]"></div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};

export default HeadsTails;
