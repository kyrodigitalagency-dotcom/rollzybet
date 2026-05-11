import React, { useState } from 'react';
import { useCasinoStore } from '../../store/useCasinoStore';

const BetInput = ({ children, onPlaceBet, winChance, payoutMultiplier, isGameActive = false }) => {
  const { betAmount, setBetAmount, halfBet, doubleBet, isPlaying } = useCasinoStore();
  const [mode, setMode] = useState('Manual');

  const profitOnWin = (betAmount * payoutMultiplier) - betAmount;

  return (
    <div className="flex flex-col w-full md:w-[320px] bg-bg-panel shrink-0 rounded-l-lg p-4">
      
      {/* Manual / Auto Toggle */}
      <div className="bg-bg-input rounded-full p-1 flex mb-4 w-fit mx-auto">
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
        {/* Placeholder for hotkeys icon */}
        <button className="px-3 py-1.5 text-text-muted hover:text-white flex items-center justify-center">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z"></path></svg>
        </button>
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
            />
            <div className="flex items-center text-text-muted">
              {/* Fake flag icon */}
              <div className="w-4 h-3 bg-blue-500 rounded-sm overflow-hidden flex items-center justify-center opacity-80 mr-2">
                <div className="w-1 h-1 bg-white rounded-full"></div>
              </div>
            </div>
          </div>
          <div className="flex h-full items-center gap-[1px]">
            <button 
              onClick={halfBet}
              className="h-full px-3 text-xs font-bold text-text-muted bg-bg-panel hover:bg-border transition-colors rounded-sm"
            >
              ½
            </button>
            <button 
              onClick={doubleBet}
              className="h-full px-3 text-xs font-bold text-text-muted bg-bg-panel hover:bg-border transition-colors rounded-sm"
            >
              2×
            </button>
          </div>
        </div>
      </div>

      {/* Game Specific Controls */}
      {children && (
        <div className="mb-4 space-y-4">
          {children}
        </div>
      )}

      {/* Profit on Win */}
      <div className="mb-4">
        <label className="stake-label">Profit on Win</label>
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

      {/* Place Bet Button */}
      <button
        onClick={() => !isPlaying && !isGameActive && betAmount > 0 && onPlaceBet()}
        disabled={isPlaying || isGameActive || betAmount <= 0}
        className="stake-button w-full h-12 text-base mt-2"
      >
        Bet
      </button>

    </div>
  );
};

export default BetInput;
