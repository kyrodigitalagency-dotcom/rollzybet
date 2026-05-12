import React, { useState, useRef, useEffect } from 'react';
import BetInput from '../../components/UI/BetInput';
import { useCasinoStore } from '../../store/useCasinoStore';

const MULTIPLIERS = {
  Low: {
    8: [5.6, 2.1, 1.1, 1.0, 0.5, 1.0, 1.1, 2.1, 5.6],
    10: [8.9, 3.0, 1.4, 1.1, 1.0, 0.5, 1.0, 1.1, 1.4, 3.0, 8.9],
    12: [10, 3.0, 1.6, 1.4, 1.1, 1.0, 0.5, 1.0, 1.1, 1.4, 1.6, 3.0, 10],
    14: [14, 4.0, 1.7, 1.5, 1.4, 1.2, 1.0, 0.5, 1.0, 1.2, 1.4, 1.5, 1.7, 4.0, 14],
    16: [16, 9.0, 2.0, 1.4, 1.4, 1.2, 1.1, 1.0, 0.5, 1.0, 1.1, 1.2, 1.4, 1.4, 2.0, 9.0, 16],
  },
  Medium: {
    8: [13, 3.0, 1.3, 0.7, 0.4, 0.7, 1.3, 3.0, 13],
    10: [22, 5.0, 2.0, 1.4, 0.6, 0.4, 0.6, 1.4, 2.0, 5.0, 22],
    12: [33, 11, 4.0, 2.0, 1.1, 0.6, 0.3, 0.6, 1.1, 2.0, 4.0, 11, 33],
    14: [58, 15, 7.0, 3.0, 1.3, 0.7, 0.4, 0.2, 0.4, 0.7, 1.3, 3.0, 7.0, 15, 58],
    16: [110, 41, 10, 5.0, 3.0, 1.5, 1.0, 0.5, 0.3, 0.5, 1.0, 1.5, 3.0, 5.0, 10, 41, 110],
  },
  High: {
    8: [29, 4.0, 1.5, 0.3, 0.2, 0.3, 1.5, 4.0, 29],
    10: [76, 10, 3.0, 0.9, 0.3, 0.2, 0.3, 0.9, 3.0, 10, 76],
    12: [170, 24, 8.1, 2.0, 0.7, 0.2, 0.2, 0.2, 0.7, 2.0, 8.1, 24, 170],
    14: [350, 48, 12, 4.0, 1.4, 0.5, 0.2, 0.1, 0.2, 0.5, 1.4, 4.0, 12, 48, 350],
    16: [1000, 130, 26, 9.0, 4.0, 2.0, 0.2, 0.2, 0.2, 0.2, 0.2, 2.0, 4.0, 9.0, 26, 130, 1000],
  },
  Expert: {
    8: [50, 10, 3.0, 0.5, 0.3, 0.5, 3.0, 10, 50],
    10: [120, 20, 6.0, 1.5, 0.4, 0.2, 0.4, 1.5, 6.0, 20, 120],
    12: [400, 50, 15, 5.0, 1.5, 0.5, 0.2, 0.5, 1.5, 5.0, 15, 50, 400],
    14: [1000, 100, 25, 8.0, 3.0, 1.0, 0.4, 0.2, 0.4, 1.0, 3.0, 8.0, 25, 100, 1000],
    16: [10000, 216, 26, 7.0, 2.5, 1.1, 0.1, 0.1, 0.1, 0.1, 0.1, 1.1, 2.5, 7.0, 26, 216, 10000],
  }
};

const COLORS = {
  Low: { dim: [26, 74, 138], bright: [96, 165, 250] },     // #1a4a8a -> #60a5fa
  Medium: { dim: [20, 83, 45], bright: [34, 197, 94] },    // #14532d -> #22c55e
  High: { dim: [124, 45, 18], bright: [251, 146, 60] },    // #7c2d12 -> #fb923c
  Expert: { dim: [67, 20, 7], bright: [194, 65, 12] },     // #431407 -> #c2410c
};

const GRAVITY = 0.22;
const FRICTION = 0.96;
const BOUNCE = 0.38;
const BALL_RADIUS = 7;
const PIN_RADIUS = 4;

function lerpColor(c1, c2, t) {
  const r = Math.round(c1[0] + (c2[0] - c1[0]) * t);
  const g = Math.round(c1[1] + (c2[1] - c1[1]) * t);
  const b = Math.round(c1[2] + (c2[2] - c1[2]) * t);
  return `rgb(${r}, ${g}, ${b})`;
}

const Plinko = () => {
  const [risk, setRisk] = useState('Medium');
  const [rows, setRows] = useState(12);
  const [winPopup, setWinPopup] = useState(null);
  const [bucketHits, setBucketHits] = useState({});
  const canvasRef = useRef(null);
  const { placeBet, betAmount, balance } = useCasinoStore();
  
  const ballsRef = useRef([]);
  const canvasWidth = 800;
  const canvasHeight = 700;
  
  const [autoCount, setAutoCount] = useState(0);
  const [isAuto, setIsAuto] = useState(false);
  const autoIntervalRef = useRef(null);

  const stopAuto = () => {
    setIsAuto(false);
    if (autoIntervalRef.current) clearInterval(autoIntervalRef.current);
  };

  const handleDrop = () => {
    if (balance < betAmount) {
      stopAuto();
      alert("Insufficient balance!");
      return;
    }
    
    ballsRef.current.push({
      id: Date.now() + Math.random(),
      x: canvasWidth / 2 + (Math.random() - 0.5) * 8, // Seed entropy ±4px
      y: 20,
      vx: (Math.random() - 0.5) * 0.6, // Initial lateral speed -0.3 to 0.3
      vy: 1.2,
      trail: [],
      resolved: false
    });
  };

  const toggleAuto = () => {
    if (isAuto) {
      stopAuto();
    } else {
      if (autoCount > 0) {
        setIsAuto(true);
        let count = autoCount;
        handleDrop();
        count--;
        
        autoIntervalRef.current = setInterval(() => {
          if (count <= 0) {
            stopAuto();
          } else {
            handleDrop();
            count--;
            setAutoCount(count);
          }
        }, 600);
      } else {
        handleDrop(); // Just a manual drop if autoCount is 0
      }
    }
  };

  useEffect(() => {
    return () => stopAuto();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let animationFrameId;
    const pinSpacingX = 36;
    const pinSpacingY = 36;
    const paddingTop = 60;
    const maxDrawY = paddingTop + (rows - 1) * pinSpacingY + 40;
    
    const pins = [];
    for (let r = 0; r < rows; r++) {
      const numPins = r + 3;
      for (let c = 0; c < numPins; c++) {
        const x = canvasWidth / 2 + (c - (r + 2) / 2) * pinSpacingX;
        const y = paddingTop + r * pinSpacingY;
        pins.push({ x, y });
      }
    }
    
    const buckets = [];
    for (let i = 0; i <= rows; i++) {
      const x = canvasWidth / 2 + (i - rows / 2) * pinSpacingX;
      buckets.push({ x, index: i });
    }

    const update = () => {
      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      
      // Draw Pins
      ctx.fillStyle = '#b1bad3';
      for (const pin of pins) {
        ctx.beginPath();
        ctx.arc(pin.x, pin.y, PIN_RADIUS, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowColor = 'rgba(0,0,0,0.5)';
        ctx.shadowBlur = 4;
      }
      ctx.shadowBlur = 0;
      
      ballsRef.current.forEach(ball => {
        if (ball.resolved) return;
        
        ball.vy += GRAVITY;
        ball.vx *= FRICTION;
        ball.x += ball.vx;
        ball.y += ball.vy;
        
        ball.trail.unshift({x: ball.x, y: ball.y});
        if (ball.trail.length > 6) ball.trail.pop();
        
        for (const pin of pins) {
          const dx = ball.x - pin.x;
          const dy = ball.y - pin.y;
          const dist = Math.sqrt(dx*dx + dy*dy);
          const minDist = BALL_RADIUS + PIN_RADIUS;
          if (dist < minDist) {
            const nx = dx / dist;
            const ny = dy / dist;
            const overlap = minDist - dist;
            ball.x += nx * overlap;
            ball.y += ny * overlap;
            
            const dot = ball.vx * nx + ball.vy * ny;
            ball.vx -= (1 + BOUNCE) * dot * nx;
            ball.vy -= (1 + BOUNCE) * dot * ny;
            
            // Critical lateral noise for spread
            ball.vx += (Math.random() - 0.5) * 1.2;
          }
        }
        
        if (ball.x < BALL_RADIUS) {
          ball.x = BALL_RADIUS;
          ball.vx *= -1;
        } else if (ball.x > canvasWidth - BALL_RADIUS) {
          ball.x = canvasWidth - BALL_RADIUS;
          ball.vx *= -1;
        }
        
        // Trail render
        ball.trail.forEach((pt, i) => {
          const alpha = ((ball.trail.length - i) / ball.trail.length) * 0.3;
          const radius = BALL_RADIUS * ((ball.trail.length - i) / ball.trail.length) * 0.7;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(59, 130, 246, ${alpha})`;
          ctx.fill();
        });
        
        // Ball Gradient
        const grad = ctx.createRadialGradient(
          ball.x - 2, ball.y - 2, 0,
          ball.x, ball.y, BALL_RADIUS
        );
        grad.addColorStop(0, '#93c5fd');
        grad.addColorStop(0.5, '#3b82f6');
        grad.addColorStop(1, '#1d4ed8');
        
        ctx.beginPath();
        ctx.arc(ball.x, ball.y, BALL_RADIUS, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
        
        // Ball Highlight
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(ball.x - 2, ball.y - 2, 1.5, 0, Math.PI * 2);
        ctx.fill();
        
        // Resolve Bucket
        if (ball.y >= maxDrawY - BALL_RADIUS) {
          ball.resolved = true;
          let closest = 0;
          let minDiff = Infinity;
          for (let i = 0; i < buckets.length; i++) {
            const diff = Math.abs(ball.x - buckets[i].x);
            if (diff < minDiff) {
              minDiff = diff;
              closest = i;
            }
          }
          
          const mArr = MULTIPLIERS[risk][rows];
          const mult = mArr[closest];
          const payout = betAmount * mult;
          
          placeBet('Plinko', { win: mult >= 1, multiplier: mult, payout });
          
          setBucketHits(prev => ({ ...prev, [closest]: Date.now() }));
          
          if (mult >= 2) {
            setWinPopup({ multiplier: mult, id: Date.now() });
            setTimeout(() => setWinPopup(null), 1200);
          }
          
          setTimeout(() => {
            ballsRef.current = ballsRef.current.filter(b => b.id !== ball.id);
          }, 0);
        }
      });
      
      animationFrameId = requestAnimationFrame(update);
    };
    
    animationFrameId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animationFrameId);
  }, [rows, risk, betAmount, placeBet]);

  const renderBuckets = () => {
    const mArr = MULTIPLIERS[risk][rows];
    const pinSpacingX = 36;
    const pinSpacingY = 36;
    const paddingTop = 60;
    const maxDrawY = paddingTop + (rows - 1) * pinSpacingY + 40;
    const mid = Math.floor(rows / 2);

    return mArr.map((m, i) => {
      const x = canvasWidth / 2 + (i - rows / 2) * pinSpacingX;
      
      const d = Math.abs(i - mid) / mid;
      const c1 = COLORS[risk].dim;
      const c2 = COLORS[risk].bright;
      const color = lerpColor(c1, c2, d);
      
      return (
        <div
          key={`${i}-${bucketHits[i] || 0}`}
          className="absolute text-white font-bold flex items-center justify-center text-[10px] rounded shadow-[0_2px_0_rgba(0,0,0,0.3)] origin-center z-10"
          style={{
            left: `${(x / canvasWidth) * 100}%`,
            top: `${(maxDrawY / canvasHeight) * 100}%`,
            width: `${(pinSpacingX - 4) / canvasWidth * 100}%`,
            height: '24px',
            backgroundColor: color,
            transform: 'translateX(-50%)',
            animation: bucketHits[i] ? 'bucketHitAnim 400ms ease-out' : 'none'
          }}
        >
          {m >= 1000 ? (m / 1000) + 'K' : m}×
        </div>
      );
    });
  };

  return (
    <div className="flex flex-col lg:flex-row max-w-6xl mx-auto mt-4 bg-bg-card rounded-lg shadow-xl overflow-hidden min-h-[600px]">
      <style>
        {`
          @keyframes bucketHitAnim {
            0%   { transform: translateX(-50%) scale(1.18); filter: brightness(2.0); }
            100% { transform: translateX(-50%) scale(1.0);  filter: brightness(1.0); }
          }
          @keyframes springPop {
            0% { transform: scale(0); }
            100% { transform: scale(1); }
          }
          @keyframes fadeOut {
            0% { opacity: 1; }
            100% { opacity: 0; }
          }
        `}
      </style>

      {/* Left Panel */}
      <BetInput 
        onPlaceBet={toggleAuto} 
        winChance={50} 
        payoutMultiplier={MULTIPLIERS[risk][rows][Math.floor(rows/2)]}
        isGameActive={isAuto}
      >
        <div className="mb-4">
          <label className="stake-label">Risk</label>
          <div className="stake-input-container pr-2">
            <select 
              className="bg-transparent text-white font-semibold outline-none w-full px-3 cursor-pointer"
              value={risk}
              onChange={(e) => setRisk(e.target.value)}
              disabled={isAuto}
            >
              <option value="Low" className="bg-bg-input">Low</option>
              <option value="Medium" className="bg-bg-input">Medium</option>
              <option value="High" className="bg-bg-input">High</option>
              <option value="Expert" className="bg-bg-input">Expert</option>
            </select>
          </div>
        </div>
        <div className="mb-4">
          <label className="stake-label">Rows</label>
          <div className="stake-input-container pr-2">
            <select 
              className="bg-transparent text-white font-semibold outline-none w-full px-3 cursor-pointer"
              value={rows}
              onChange={(e) => setRows(Number(e.target.value))}
              disabled={isAuto}
            >
              {[8,10,12,14,16].map(r => (
                <option key={r} value={r} className="bg-bg-input">{r}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="mb-4">
          <label className="stake-label">Auto Drops (0 for manual)</label>
          <div className="stake-input-container">
            <input 
              type="number"
              className="stake-input"
              value={autoCount}
              onChange={(e) => setAutoCount(Number(e.target.value))}
              min="0"
              disabled={isAuto}
            />
          </div>
        </div>
        
        {isAuto && (
          <button 
            onClick={stopAuto}
            className="w-full bg-accent-red hover:bg-red-600 text-white font-bold py-2 rounded mt-2 shadow-lg transition-colors"
          >
            Stop Auto Mode
          </button>
        )}
      </BetInput>

      {/* Game Area */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 relative overflow-hidden bg-[#0d0f1c]">
        <div className="relative w-full max-w-[800px] aspect-[800/700]">
          <canvas
            ref={canvasRef}
            width={canvasWidth}
            height={canvasHeight}
            className="absolute inset-0 w-full h-full"
          />
          {renderBuckets()}
        </div>

        {winPopup && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-50">
            <div className="bg-black/30 absolute inset-0" style={{ animation: 'fadeOut 300ms ease-out forwards 900ms' }} />
            <div 
              className="relative flex flex-col items-center justify-center"
              style={{ animation: 'springPop 600ms cubic-bezier(0.34, 1.56, 0.64, 1) forwards' }}
            >
              <div className="text-6xl font-black text-accent-green drop-shadow-[0_0_20px_rgba(0,255,0,0.6)]">
                {winPopup.multiplier}×
              </div>
              <div className="text-white font-bold tracking-widest text-lg mt-2 drop-shadow-md">
                MULTIPLIER
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Plinko;
