import React, { useState } from 'react';
import BetInput from '../../components/UI/BetInput';
import { useCasinoStore } from '../../store/useCasinoStore';

const GRID_SIZE = 25; // 5x5

const Mines = () => {
  const [minesCount, setMinesCount] = useState(3);
  const [grid, setGrid] = useState(Array(GRID_SIZE).fill({ revealed: false, isMine: false }));
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [currentMultiplier, setCurrentMultiplier] = useState(1.0);
  const [revealedCount, setRevealedCount] = useState(0);

  const { placeBet, betAmount } = useCasinoStore();

  const handleStart = () => {
    let newGrid = Array(GRID_SIZE).fill({ revealed: false, isMine: false });
    let mineIndices = [];
    while (mineIndices.length < minesCount) {
      const r = Math.floor(Math.random() * GRID_SIZE);
      if (!mineIndices.includes(r)) mineIndices.push(r);
    }
    
    newGrid = newGrid.map((cell, i) => ({ ...cell, isMine: mineIndices.includes(i) }));

    setGrid(newGrid);
    setIsPlaying(true);
    setGameOver(false);
    setCurrentMultiplier(1.0);
    setRevealedCount(0);
  };

  const handleCashout = () => {
    setGameOver(true);
    setIsPlaying(false);
    placeBet('Mines', { win: true, multiplier: currentMultiplier, payout: betAmount * currentMultiplier });
    setGrid(prev => prev.map(cell => ({ ...cell, revealed: true })));
  };

  const handleTileClick = (index) => {
    if (!isPlaying || gameOver || grid[index].revealed) return;

    const newGrid = [...grid];
    newGrid[index] = { ...newGrid[index], revealed: true };
    setGrid(newGrid);

    if (newGrid[index].isMine) {
      setGameOver(true);
      setIsPlaying(false);
      setGrid(prev => prev.map(cell => cell.isMine ? { ...cell, revealed: true } : cell));
      placeBet('Mines', { win: false, multiplier: 0, payout: 0 });
    } else {
      const newRevealedCount = revealedCount + 1;
      setRevealedCount(newRevealedCount);
      
      const safeRemaining = GRID_SIZE - minesCount - newRevealedCount;
      const newMult = currentMultiplier + (currentMultiplier * (minesCount / (safeRemaining + 1)) * 0.95);
      setCurrentMultiplier(newMult);

      if (newRevealedCount === GRID_SIZE - minesCount) {
        setGameOver(true);
        setIsPlaying(false);
        placeBet('Mines', { win: true, multiplier: newMult, payout: betAmount * newMult });
        setGrid(prev => prev.map(cell => ({ ...cell, revealed: true })));
      }
    }
  };

  return (
    <div className="flex flex-col lg:flex-row max-w-6xl mx-auto mt-4 bg-bg-card rounded-lg shadow-xl overflow-hidden min-h-[600px]">
      
      {/* Left Panel */}
      <div className="flex flex-col w-full md:w-[320px] bg-bg-panel shrink-0 p-4">
        
        {/* Game Specific Controls inside panel */}
        <div className="mb-4">
          <label className="stake-label">Mines</label>
          <div className="stake-input-container pr-2">
            <select 
              className="bg-transparent text-white font-semibold outline-none w-full px-3"
              value={minesCount}
              onChange={(e) => setMinesCount(Number(e.target.value))}
              disabled={isPlaying}
            >
              {[...Array(24)].map((_, i) => (
                <option key={i+1} value={i+1} className="bg-bg-input">{i+1}</option>
              ))}
            </select>
          </div>
        </div>

        {isPlaying && (
          <div className="mb-4 grid grid-cols-2 gap-2">
            <div className="bg-bg-input rounded p-2 text-center">
               <div className="text-[10px] text-text-muted font-bold mb-1 uppercase">Multiplier</div>
               <div className="text-white font-bold">{currentMultiplier.toFixed(2)}×</div>
            </div>
            <div className="bg-bg-input rounded p-2 text-center">
               <div className="text-[10px] text-text-muted font-bold mb-1 uppercase">Next Payout</div>
               <div className="text-accent-green font-bold">${(betAmount * currentMultiplier).toFixed(2)}</div>
            </div>
          </div>
        )}

        {/* Regular BetInput area simulated manually since button changes */}
        <div className="mb-4">
          <div className="flex justify-between items-center">
            <label className="stake-label">Bet Amount</label>
            <span className="text-text-muted text-xs font-semibold mb-1">$0.00</span>
          </div>
          <div className="stake-input-container p-1 pl-0">
             <div className="flex items-center w-full px-2">
               <span className="text-text-muted mr-1 font-semibold">$</span>
               <input
                 type="number"
                 className="stake-input p-0"
                 value={betAmount}
                 readOnly
                 disabled={isPlaying}
               />
             </div>
          </div>
        </div>

        {!isPlaying ? (
          <button
            onClick={handleStart}
            disabled={betAmount <= 0}
            className="stake-button w-full h-12 text-base mt-2"
          >
            Bet
          </button>
        ) : (
          <button
            onClick={handleCashout}
            className="w-full h-12 text-base mt-2 bg-accent-green hover:bg-[#00c701] text-bg-main font-bold rounded transition-colors"
          >
            Cashout
          </button>
        )}
      </div>

      {/* Game Area */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 relative">
        <div className="grid grid-cols-5 grid-rows-5 gap-2 w-full max-w-[400px] aspect-square">
          {grid.map((cell, i) => {
            let bgColor = "bg-bg-panel hover:-translate-y-1";
            let content = null;

            if (cell.revealed) {
              bgColor = "bg-bg-input";
              if (cell.isMine) {
                 bgColor = "bg-accent-red";
                 content = <div className="text-3xl leading-none">💣</div>;
              } else {
                 bgColor = "bg-bg-input";
                 content = <div className="text-3xl leading-none text-accent-green">💎</div>;
              }
            }

            return (
              <button
                key={i}
                onClick={() => handleTileClick(i)}
                disabled={cell.revealed || gameOver}
                className={`w-full h-full rounded border border-border shadow transition-all flex items-center justify-center ${bgColor} ${!cell.revealed && !gameOver ? 'cursor-pointer hover:bg-border' : 'cursor-default'}`}
              >
                {content}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Mines;
