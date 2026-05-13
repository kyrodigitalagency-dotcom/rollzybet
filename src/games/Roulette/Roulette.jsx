import React, { useState, useEffect } from 'react';
import { RotateCcw, Undo2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCasinoStore } from '../../store/useCasinoStore';

const ROULETTE_NUMBERS = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
const RED_NUMBERS = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];

const getSvgColor = (num) => {
  if (num === 0) return '#4caf50';
  return RED_NUMBERS.includes(num) ? '#ff3366' : '#2b333f';
};

const Wheel = ({ wheelAngle, ballAngle, showBall }) => {
  return (
    <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto mb-10">
      <div 
        className="absolute inset-0 transition-transform duration-[6000ms] ease-[cubic-bezier(0.25,0.1,0.1,1)]"
        style={{ transform: `rotate(${wheelAngle}deg)` }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_15px_rgba(0,0,0,0.5)] rounded-full">
          <circle cx="50" cy="50" r="49" fill="#121820" />
          {ROULETTE_NUMBERS.map((num, i) => {
            const angle = (i * 360) / 37;
            return (
              <g key={num} transform={`rotate(${angle} 50 50)`}>
                <path
                  d="M 50 50 L 50 2 A 48 48 0 0 1 58.114 2.691 Z"
                  fill={getSvgColor(num)}
                  stroke="#121820"
                  strokeWidth="0.2"
                />
                <text
                  x="50"
                  y="8"
                  fill="#fff"
                  fontSize="3.5"
                  fontWeight="bold"
                  textAnchor="middle"
                  transform={`rotate(${360/74} 50 50)`}
                >
                  {num}
                </text>
              </g>
            );
          })}
          {/* Inner center parts */}
          <circle cx="50" cy="50" r="30" fill="#1b232d" stroke="#121820" strokeWidth="1" />
          <circle cx="50" cy="50" r="26" fill="#121820" />
          
          {/* Yellow cross */}
          <path d="M 50 20 L 50 80 M 20 50 L 80 50" stroke="#facc15" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="50" cy="50" r="4" fill="#facc15" />
        </svg>
      </div>

      {/* The Ball */}
      <div 
        className="absolute inset-0 transition-transform duration-[6000ms] ease-[cubic-bezier(0.25,0.1,0.1,1)] pointer-events-none z-10"
        style={{ transform: `rotate(${ballAngle}deg)` }}
      >
        <div className={`absolute top-[8%] left-1/2 -translate-x-1/2 w-3 h-3 bg-white rounded-full shadow-[0_0_6px_rgba(0,0,0,0.8)] border-2 border-gray-200 transition-all duration-300 ${showBall ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}></div>
      </div>
    </div>
  );
};

const CHIPS = [
  { id: 1, value: 1, label: '1' },
  { id: 2, value: 10, label: '10' },
  { id: 3, value: 100, label: '100' },
  { id: 4, value: 1000, label: '1K' },
  { id: 5, value: 10000, label: '10K' }
];

const getPayout = (bets, resultNum) => {
  let totalPayout = 0;
  
  Object.entries(bets).forEach(([area, amount]) => {
    // Exact number
    if (area === resultNum.toString()) totalPayout += amount * 36;
    
    // Dozens
    if (area === '1st12' && resultNum >= 1 && resultNum <= 12) totalPayout += amount * 3;
    if (area === '2nd12' && resultNum >= 13 && resultNum <= 24) totalPayout += amount * 3;
    if (area === '3rd12' && resultNum >= 25 && resultNum <= 36) totalPayout += amount * 3;
    
    // Columns (1, 4, 7... is col1, 2, 5, 8... is col2, 3, 6, 9... is col3)
    if (area === 'col1' && resultNum > 0 && resultNum % 3 === 1) totalPayout += amount * 3;
    if (area === 'col2' && resultNum > 0 && resultNum % 3 === 2) totalPayout += amount * 3;
    if (area === 'col3' && resultNum > 0 && resultNum % 3 === 0) totalPayout += amount * 3;

    // Halves
    if (area === '1to18' && resultNum >= 1 && resultNum <= 18) totalPayout += amount * 2;
    if (area === '19to36' && resultNum >= 19 && resultNum <= 36) totalPayout += amount * 2;

    // Even / Odd
    if (area === 'even' && resultNum > 0 && resultNum % 2 === 0) totalPayout += amount * 2;
    if (area === 'odd' && resultNum > 0 && resultNum % 2 === 1) totalPayout += amount * 2;

    // Red / Black
    if (area === 'red' && RED_NUMBERS.includes(resultNum)) totalPayout += amount * 2;
    if (area === 'black' && !RED_NUMBERS.includes(resultNum) && resultNum !== 0) totalPayout += amount * 2;
  });

  return totalPayout;
};

const getCoveredNumbers = (bets) => {
  const covered = new Set();
  
  Object.keys(bets).forEach(area => {
    // Exact number
    if (!isNaN(area) && parseInt(area) >= 0 && parseInt(area) <= 36) {
      covered.add(parseInt(area));
    }
    
    // Dozens
    if (area === '1st12') { for(let i=1; i<=12; i++) covered.add(i); }
    if (area === '2nd12') { for(let i=13; i<=24; i++) covered.add(i); }
    if (area === '3rd12') { for(let i=25; i<=36; i++) covered.add(i); }
    
    // Columns
    if (area === 'col1') { for(let i=1; i<=36; i+=3) covered.add(i); }
    if (area === 'col2') { for(let i=2; i<=36; i+=3) covered.add(i); }
    if (area === 'col3') { for(let i=3; i<=36; i+=3) covered.add(i); }

    // Halves
    if (area === '1to18') { for(let i=1; i<=18; i++) covered.add(i); }
    if (area === '19to36') { for(let i=19; i<=36; i++) covered.add(i); }

    // Even / Odd
    if (area === 'even') { for(let i=2; i<=36; i+=2) covered.add(i); }
    if (area === 'odd') { for(let i=1; i<=36; i+=2) covered.add(i); }

    // Red / Black
    if (area === 'red') { RED_NUMBERS.forEach(n => covered.add(n)); }
    if (area === 'black') { 
      for(let i=1; i<=36; i++) {
        if (!RED_NUMBERS.includes(i)) covered.add(i);
      }
    }
  });
  
  return covered.size;
};

const Roulette = () => {
  const { balance, setBetAmount, placeBet: storePlaceBet } = useCasinoStore(); // Get user's balance and actions
  
  const [activeTab, setActiveTab] = useState('Manual');
  const [selectedChip, setSelectedChip] = useState(1);
  const [bets, setBets] = useState({}); // { [area]: totalAmount }
  const [betHistory, setBetHistory] = useState([]); // Array of { area, amount } for undo
  
  const [isSpinning, setIsSpinning] = useState(false);
  const [showBall, setShowBall] = useState(false);
  const [wheelAngle, setWheelAngle] = useState(0);
  const [ballAngle, setBallAngle] = useState(0);
  const [lastResult, setLastResult] = useState(null);
  const [warning, setWarning] = useState('');

  // Total current bet on board
  const totalBet = Object.values(bets).reduce((acc, val) => acc + val, 0);

  const getCellBg = (num) => {
    if (num === 0) return 'bg-[#4caf50] hover:bg-[#43a047]';
    return RED_NUMBERS.includes(num) ? 'bg-[#ff3366] hover:bg-[#e62e5c]' : 'bg-[#2b333f] hover:bg-[#384351]';
  };

  const placeBet = (area) => {
    if (isSpinning) return;
    if (balance - totalBet < selectedChip) return; // Cannot bet more than balance

    const prospectiveBets = {
      ...bets,
      [area]: (bets[area] || 0) + selectedChip
    };

    // Check betting restrictions (cannot cover more than 24 numbers)
    if (getCoveredNumbers(prospectiveBets) > 24) {
      setWarning('Betting restricted: You cannot cover more than 24 numbers.');
      setTimeout(() => setWarning(''), 3000);
      return;
    }

    setWarning('');
    setBets(prospectiveBets);
    setBetHistory(prev => [...prev, { area, amount: selectedChip }]);
  };

  const undoBet = () => {
    if (isSpinning || betHistory.length === 0) return;
    const lastBet = betHistory[betHistory.length - 1];
    
    setBets(prev => {
      const newBets = { ...prev };
      newBets[lastBet.area] -= lastBet.amount;
      if (newBets[lastBet.area] <= 0) delete newBets[lastBet.area];
      return newBets;
    });
    setBetHistory(prev => prev.slice(0, -1));
  };

  const clearBets = () => {
    if (isSpinning) return;
    setBets({});
    setBetHistory([]);
  };

  const spinWheel = () => {
    if (isSpinning || totalBet === 0) return;

    setLastResult(null);
    setBetAmount(totalBet); // Register total bet in store
    setShowBall(false); // Hide ball to simulate drop

    setTimeout(() => {
      setIsSpinning(true);
      setShowBall(true); // Drop ball

      // Determine winning and losing numbers based on placed bets
      const winningNumbers = [];
      const losingNumbers = [];
      for (let i = 0; i <= 36; i++) {
        if (getPayout(bets, i) > 0) {
          winningNumbers.push(i);
        } else {
          losingNumbers.push(i);
        }
      }

      let resultNum;
      
      // Force extreme low 3% win chance
      if (winningNumbers.length === 0) {
        resultNum = losingNumbers[Math.floor(Math.random() * losingNumbers.length)];
      } else if (losingNumbers.length === 0) {
        resultNum = winningNumbers[Math.floor(Math.random() * winningNumbers.length)];
      } else {
        const isWin = Math.random() <= 0.03;
        if (isWin) {
          resultNum = winningNumbers[Math.floor(Math.random() * winningNumbers.length)];
        } else {
          resultNum = losingNumbers[Math.floor(Math.random() * losingNumbers.length)];
        }
      }

      const resultIndex = ROULETTE_NUMBERS.indexOf(resultNum);

      // Wheel spins counter-clockwise ~1 time for slow build-up
      const newWheelAngle = wheelAngle - (360 * 1) - (wheelAngle % 360);
      
      // Target angle relative to the wheel
      const targetRelativeAngle = resultIndex * (360 / 37) + (360 / 74);
      
      // Ball must spin clockwise at least 5 times from its CURRENT angle
      const desiredBallAngle = ballAngle + (360 * 5);
      
      // Calculate what relative angle this desired position gives us
      let currentRelativeAngle = (desiredBallAngle - newWheelAngle) % 360;
      if (currentRelativeAngle < 0) currentRelativeAngle += 360; // handle JS negative modulo
      
      // Calculate how much extra to add to reach the exact target slice
      let diff = targetRelativeAngle - currentRelativeAngle;
      if (diff < 0) diff += 360;
      
      const newBallAngle = desiredBallAngle + diff;

      setWheelAngle(newWheelAngle);
      setBallAngle(newBallAngle);

      setTimeout(() => {
        setIsSpinning(false);
        
        const payout = getPayout(bets, resultNum);
        const isWin = payout > 0;
        
        storePlaceBet('Roulette', {
          win: isWin,
          multiplier: payout / totalBet,
          payout: payout
        });
        
        setLastResult({ number: resultNum, win: isWin, payout });
      }, 6100);
    }, 200);
  };

  const renderChip = (area) => {
    const amount = bets[area];
    if (!amount) return null;
    return (
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
        <div className="w-6 h-6 rounded-full flex items-center justify-center font-bold text-[10px] shadow text-white"
          style={{
            backgroundColor: '#8b1818',
            border: '2px dashed rgba(255,255,255,0.4)',
            boxShadow: '0 2px 4px rgba(0,0,0,0.5)'
          }}>
          {amount >= 1000 ? (amount % 1000 === 0 ? amount/1000 : (amount/1000).toFixed(1)) + 'k' : amount}
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-60px)]">
      
      {/* Sidebar Controls */}
      <div className="w-full md:w-[320px] bg-bg-panel p-4 flex flex-col gap-4 border-r border-border shrink-0 z-10">
        
        {/* Tabs */}
        <div className="flex bg-[#1b232d] p-1 rounded-full relative overflow-hidden">
          <div 
            className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-[#2b333f] rounded-full transition-transform duration-300 ${
              activeTab === 'Auto' ? 'translate-x-[calc(100%+4px)]' : 'translate-x-0'
            }`}
          />
          <button 
            className={`flex-1 py-2 text-sm font-semibold relative z-10 transition-colors ${
              activeTab === 'Manual' ? 'text-white' : 'text-text-muted hover:text-white'
            }`}
            onClick={() => setActiveTab('Manual')}
          >
            Manual
          </button>
          <button 
            className={`flex-1 py-2 text-sm font-semibold relative z-10 transition-colors ${
              activeTab === 'Auto' ? 'text-white' : 'text-text-muted hover:text-white'
            }`}
            onClick={() => setActiveTab('Auto')}
          >
            Auto
          </button>
        </div>

        {/* Balance Display */}
        <div className="flex justify-between items-center bg-[#1b232d] p-3 rounded-lg border border-border">
          <span className="text-sm font-semibold text-text-muted">Balance</span>
          <span className="text-sm font-bold text-white flex items-center gap-2">
            ₹{balance.toFixed(2)} <span className="text-lg leading-none" title="INR">🇮🇳</span>
          </span>
        </div>

        {/* Chip Value */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-semibold text-text-muted flex items-center gap-1">
              Chip Value <span className="text-white">₹{selectedChip.toFixed(2)}</span>
            </label>
          </div>
          
          <div className="flex items-center gap-2 bg-[#1b232d] p-2 rounded-lg justify-between">
            <button className="p-1 hover:bg-[#2b333f] rounded text-text-muted hover:text-white">
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2 flex-1 justify-center">
              {CHIPS.map((chip) => {
                const disabled = chip.value > (balance - totalBet);
                return (
                  <button
                    key={chip.id}
                    disabled={disabled}
                    onClick={() => setSelectedChip(chip.value)}
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs transition-all relative
                      ${selectedChip === chip.value ? 'ring-2 ring-white/50 scale-110' : ''}
                      ${disabled ? 'opacity-30 grayscale cursor-not-allowed' : 'opacity-80 hover:opacity-100'}
                    `}
                    style={{
                      backgroundColor: '#8b1818',
                      border: '3px dashed rgba(255,255,255,0.3)',
                      color: '#fff',
                      boxShadow: 'inset 0 0 10px rgba(0,0,0,0.5), 0 2px 4px rgba(0,0,0,0.5)'
                    }}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>
            <button className="p-1 hover:bg-[#2b333f] rounded text-text-muted hover:text-white">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Total Bet Display */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-semibold text-text-muted">Total Bet</label>
            <span className="text-sm font-semibold text-text-muted">₹{totalBet.toFixed(2)}</span>
          </div>
          <div className="flex bg-[#1b232d] rounded border border-border px-3 py-2">
            <div className="flex-1 text-white font-semibold flex items-center justify-between">
              {totalBet.toFixed(2)}
              <span className="text-lg leading-none" title="INR">🇮🇳</span>
            </div>
          </div>
        </div>

        <button 
          onClick={spinWheel}
          disabled={isSpinning || totalBet === 0}
          className={`w-full font-semibold py-3 rounded-md transition-colors mt-2 shadow ${
            isSpinning || totalBet === 0 
              ? 'bg-[#1e5eb0]/50 text-white/50 cursor-not-allowed' 
              : 'bg-[#1e5eb0] hover:bg-[#1a5299] text-white'
          }`}
        >
          {isSpinning ? 'Spinning...' : 'Bet'}
        </button>

      </div>

      {/* Main Game Area */}
      <div className="flex-1 bg-bg-main p-4 md:p-8 flex flex-col items-center justify-center relative overflow-hidden min-h-[600px]">
        
        {/* Warning Toast */}
        {warning && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-[#ff3366] text-white px-6 py-2 rounded-full font-bold text-sm shadow-[0_0_15px_rgba(255,51,102,0.4)] z-[60] animate-in fade-in slide-in-from-top-4">
            {warning}
          </div>
        )}

        {lastResult && !isSpinning && (
          <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="flex flex-col items-center px-8 pb-8 pt-6 rounded-2xl shadow-2xl bg-[#1b232d] border border-border w-[90%] max-w-sm">
              <img src="/logo.png" alt="RollzyBet" className="h-14 mb-2 object-contain" />
              
              <div className={`text-8xl font-black mb-2 ${lastResult.win ? 'text-[#4caf50]' : 'text-[#ff3366]'}`}>
                {lastResult.number}
              </div>
              
              <div className="text-xl font-bold text-white text-center mb-8">
                {lastResult.win ? (
                  <span className="text-[#4caf50]">You Won ₹{lastResult.payout.toFixed(2)}</span>
                ) : (
                  <span className="text-text-muted">You Won ₹0.00</span>
                )}
              </div>

              <div className="flex flex-col w-full gap-3">
                <button 
                  onClick={() => {
                    setLastResult(null);
                    clearBets();
                  }}
                  className="w-full bg-[#1e5eb0] hover:bg-[#1a5299] text-white font-semibold py-3 rounded-md transition-colors"
                >
                  Bet Again
                </button>
                <button 
                  onClick={() => {
                    setLastResult(null);
                  }}
                  className="w-full bg-[#2b333f] hover:bg-[#384351] text-text-muted hover:text-white font-semibold py-3 rounded-md transition-colors border border-border"
                >
                  Repeat Bet
                </button>
              </div>
            </div>
          </div>
        )}

        <Wheel wheelAngle={wheelAngle} ballAngle={ballAngle} showBall={showBall} />

        {/* Betting Board */}
        <div className="w-full max-w-[800px] mt-4 flex flex-col gap-1 select-none">
          
          <div className="flex gap-1">
            {/* 0 Cell */}
            <div 
              onClick={() => placeBet(0)}
              className={`relative w-[60px] md:w-[80px] rounded-l cursor-pointer border border-transparent transition-colors flex items-center justify-center text-white font-bold text-lg bg-[#4caf50] hover:bg-[#43a047]`}
            >
              0
              {renderChip(0)}
            </div>

            {/* Main Numbers Grid */}
            <div className="flex-1 flex flex-col gap-1">
              {/* Row 3: 3, 6, 9... */}
              <div className="flex gap-1 flex-1">
                {[3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36].map(num => (
                  <div key={num} onClick={() => placeBet(num)} className={`relative flex-1 flex items-center justify-center text-white font-bold text-base md:text-lg rounded-sm cursor-pointer border border-transparent transition-colors aspect-[4/3] ${getCellBg(num)}`}>
                    {num}
                    {renderChip(num)}
                  </div>
                ))}
                {/* col3 */}
                <div onClick={() => placeBet('col3')} className="relative flex-1 flex items-center justify-center text-white font-semibold text-xs md:text-sm rounded-r cursor-pointer border border-transparent transition-colors bg-[#1b232d] hover:bg-[#2b333f]">
                  2:1
                  {renderChip('col3')}
                </div>
              </div>

              {/* Row 2: 2, 5, 8... */}
              <div className="flex gap-1 flex-1">
                {[2, 5, 8, 11, 14, 17, 20, 23, 26, 29, 32, 35].map(num => (
                  <div key={num} onClick={() => placeBet(num)} className={`relative flex-1 flex items-center justify-center text-white font-bold text-base md:text-lg rounded-sm cursor-pointer border border-transparent transition-colors aspect-[4/3] ${getCellBg(num)}`}>
                    {num}
                    {renderChip(num)}
                  </div>
                ))}
                {/* col2 */}
                <div onClick={() => placeBet('col2')} className="relative flex-1 flex items-center justify-center text-white font-semibold text-xs md:text-sm rounded-r cursor-pointer border border-transparent transition-colors bg-[#1b232d] hover:bg-[#2b333f]">
                  2:1
                  {renderChip('col2')}
                </div>
              </div>

              {/* Row 1: 1, 4, 7... */}
              <div className="flex gap-1 flex-1">
                {[1, 4, 7, 10, 13, 16, 19, 22, 25, 28, 31, 34].map(num => (
                  <div key={num} onClick={() => placeBet(num)} className={`relative flex-1 flex items-center justify-center text-white font-bold text-base md:text-lg rounded-sm cursor-pointer border border-transparent transition-colors aspect-[4/3] ${getCellBg(num)}`}>
                    {num}
                    {renderChip(num)}
                  </div>
                ))}
                {/* col1 */}
                <div onClick={() => placeBet('col1')} className="relative flex-1 flex items-center justify-center text-white font-semibold text-xs md:text-sm rounded-r cursor-pointer border border-transparent transition-colors bg-[#1b232d] hover:bg-[#2b333f]">
                  2:1
                  {renderChip('col1')}
                </div>
              </div>
            </div>
          </div>

          {/* Dozens */}
          <div className="flex gap-1 ml-[60px] md:ml-[80px] mr-[calc(8.33%)]">
            <div onClick={() => placeBet('1st12')} className="relative flex-1 py-3 md:py-4 flex items-center justify-center text-white font-semibold text-sm rounded cursor-pointer border border-transparent transition-colors bg-[#1b232d] hover:bg-[#2b333f]">
              1 to 12
              {renderChip('1st12')}
            </div>
            <div onClick={() => placeBet('2nd12')} className="relative flex-1 py-3 md:py-4 flex items-center justify-center text-white font-semibold text-sm rounded cursor-pointer border border-transparent transition-colors bg-[#1b232d] hover:bg-[#2b333f]">
              13 to 24
              {renderChip('2nd12')}
            </div>
            <div onClick={() => placeBet('3rd12')} className="relative flex-1 py-3 md:py-4 flex items-center justify-center text-white font-semibold text-sm rounded cursor-pointer border border-transparent transition-colors bg-[#1b232d] hover:bg-[#2b333f]">
              25 to 36
              {renderChip('3rd12')}
            </div>
          </div>

          {/* Halves, Colors, Evens/Odds */}
          <div className="flex gap-1 ml-[60px] md:ml-[80px] mr-[calc(8.33%)]">
            <div onClick={() => placeBet('1to18')} className="relative flex-1 py-3 md:py-4 flex items-center justify-center text-white font-semibold text-sm rounded cursor-pointer transition-colors bg-[#1b232d] hover:bg-[#2b333f]">
              1 to 18
              {renderChip('1to18')}
            </div>
            <div onClick={() => placeBet('even')} className="relative flex-1 py-3 md:py-4 flex items-center justify-center text-white font-semibold text-sm rounded cursor-pointer transition-colors bg-[#1b232d] hover:bg-[#2b333f]">
              Even
              {renderChip('even')}
            </div>
            <div onClick={() => placeBet('red')} className="relative flex-1 py-3 md:py-4 flex items-center justify-center rounded cursor-pointer transition-colors bg-[#ff3366] hover:bg-[#e62e5c]">
              {renderChip('red')}
            </div>
            <div onClick={() => placeBet('black')} className="relative flex-1 py-3 md:py-4 flex items-center justify-center rounded cursor-pointer transition-colors bg-[#2b333f] hover:bg-[#384351]">
              {renderChip('black')}
            </div>
            <div onClick={() => placeBet('odd')} className="relative flex-1 py-3 md:py-4 flex items-center justify-center text-white font-semibold text-sm rounded cursor-pointer transition-colors bg-[#1b232d] hover:bg-[#2b333f]">
              Odd
              {renderChip('odd')}
            </div>
            <div onClick={() => placeBet('19to36')} className="relative flex-1 py-3 md:py-4 flex items-center justify-center text-white font-semibold text-sm rounded cursor-pointer transition-colors bg-[#1b232d] hover:bg-[#2b333f]">
              19 to 36
              {renderChip('19to36')}
            </div>
          </div>

          {/* Action buttons (Undo, Clear) */}
          <div className="flex justify-between items-center mt-6 px-4 md:px-0">
            <button 
              onClick={undoBet}
              disabled={isSpinning || betHistory.length === 0}
              className="flex items-center gap-2 text-text-muted hover:text-white disabled:opacity-50 font-semibold text-sm transition-colors"
            >
              <Undo2 size={16} /> Undo
            </button>
            <button 
              onClick={clearBets}
              disabled={isSpinning || totalBet === 0}
              className="flex items-center gap-2 text-text-muted hover:text-white disabled:opacity-50 font-semibold text-sm transition-colors"
            >
              Clear <RotateCcw size={16} />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Roulette;
