import React, { useState, useRef } from 'react';
import BetInput from '../../components/UI/BetInput';
import { useCasinoStore } from '../../store/useCasinoStore';

const ROWS = 12; 
const MULTIPLIERS = [29, 4, 1.5, 0.3, 0.2, 0.3, 1.5, 4, 29];

const Plinko = () => {
  const [risk, setRisk] = useState('Medium');
  const [balls, setBalls] = useState([]);
  const boardRef = useRef(null);
  const { placeBet, betAmount } = useCasinoStore();

  const handleBet = () => {
    let position = 0;
    for (let i = 0; i < ROWS; i++) {
      position += Math.random() < 0.5 ? -0.5 : 0.5;
    }
    
    let bucketIndex = Math.floor(position + ROWS/2);
    bucketIndex = Math.max(0, Math.min(MULTIPLIERS.length - 1, Math.floor((bucketIndex / ROWS) * MULTIPLIERS.length)));
    
    const multiplier = MULTIPLIERS[bucketIndex];
    const win = multiplier >= 1;
    const payout = betAmount * multiplier;

    // Simulate instant payout for this flat design
    placeBet('Plinko', { win, multiplier, payout });
  };

  return (
    <div className="flex flex-col lg:flex-row max-w-6xl mx-auto mt-4 bg-bg-card rounded-lg shadow-xl overflow-hidden min-h-[600px]">
      
      {/* Left Panel */}
      <BetInput 
        onPlaceBet={handleBet} 
        winChance={40} 
        payoutMultiplier={MULTIPLIERS[Math.floor(MULTIPLIERS.length/2)]}
      >
        <div className="mb-4">
          <label className="stake-label">Risk</label>
          <div className="stake-input-container pr-2">
            <select 
              className="bg-transparent text-white font-semibold outline-none w-full px-3"
              value={risk}
              onChange={(e) => setRisk(e.target.value)}
            >
              <option value="Low" className="bg-bg-input">Low</option>
              <option value="Medium" className="bg-bg-input">Medium</option>
              <option value="High" className="bg-bg-input">High</option>
            </select>
          </div>
        </div>
      </BetInput>

      {/* Game Area */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 relative">
        <div ref={boardRef} className="relative w-full max-w-[500px] h-[400px]">
          {/* Static Pins */}
          {Array.from({ length: ROWS }).map((_, rowIndex) => {
            const rowWidth = (rowIndex + 3) * 30;
            return (
              <div 
                key={rowIndex} 
                className="absolute flex justify-between"
                style={{ 
                  top: `${(rowIndex / ROWS) * 80 + 10}%`,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: `${rowWidth}px`
                }}
              >
                {Array.from({ length: rowIndex + 3 }).map((_, pinIndex) => (
                  <div key={pinIndex} className="w-2 h-2 rounded-full bg-border shadow"></div>
                ))}
              </div>
            );
          })}

          {/* Buckets */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-1 justify-center w-full max-w-[450px]">
            {MULTIPLIERS.map((m, i) => {
              let color = 'bg-accent-red';
              if (m >= 2) color = 'bg-accent-green';
              else if (m >= 1) color = 'bg-yellow-500';
              
              return (
                <div 
                  key={i}
                  className={`flex-1 h-8 rounded text-xs font-bold flex items-center justify-center text-bg-main shadow-[0_2px_0_rgba(0,0,0,0.2)] ${color}`}
                >
                  {m}×
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Plinko;
