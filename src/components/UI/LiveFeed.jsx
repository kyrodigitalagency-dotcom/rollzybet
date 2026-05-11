import React, { useState, useEffect } from 'react';
import { useCasinoStore } from '../../store/useCasinoStore';

const NAMES = ['Hidden', 'Alex', 'Player99', 'Satoshi', 'CryptoKing'];

const LiveFeed = () => {
  const { betHistory } = useCasinoStore();
  const [feed, setFeed] = useState([]);
  const [activeTab, setActiveTab] = useState('My Bets');

  // Simulate incoming bets
  useEffect(() => {
    const initial = Array(10).fill(null).map((_, i) => createFakeBet(i));
    setFeed(initial);

    const interval = setInterval(() => {
      setFeed(prev => {
        const next = [createFakeBet(Date.now()), ...prev];
        if (next.length > 20) next.pop();
        return next;
      });
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  function createFakeBet(id) {
    const game = 'Dice';
    const name = NAMES[Math.floor(Math.random() * NAMES.length)];
    const bet = Math.random() * 100 + 1;
    const isWin = Math.random() > 0.6;
    const multiplier = isWin ? (Math.random() * 5 + 1.1) : 0;
    const payout = isWin ? bet * multiplier : 0;

    return {
      id: `fake-${id}`,
      user: name,
      game,
      bet,
      multiplier,
      payout,
      win: isWin,
      isReal: false
    };
  }

  const displayFeed = activeTab === 'All Bets' 
    ? [...betHistory.map(b => ({...b, isReal: true, user: 'Hidden'})), ...feed].sort((a,b) => b.id > a.id ? 1 : -1).slice(0, 15)
    : betHistory.map(b => ({...b, isReal: true, user: 'Hidden'}));

  return (
    <div className="w-full bg-bg-card rounded-lg overflow-hidden border border-border">
      
      {/* Tabs */}
      <div className="flex bg-bg-panel p-2 gap-2">
        {['My Bets', 'All Bets', 'High Rollers'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-semibold rounded transition-colors ${
              activeTab === tab ? 'bg-bg-input text-white' : 'text-text-muted hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="w-full overflow-x-auto">
        <table className="w-full text-sm text-left whitespace-nowrap">
          <thead className="text-text-muted text-xs bg-bg-input border-b border-border font-semibold">
            <tr>
              <th className="px-4 py-3">Game</th>
              <th className="px-4 py-3">User</th>
              <th className="px-4 py-3 text-right">Bet Amount</th>
              <th className="px-4 py-3 text-center">Multiplier</th>
              <th className="px-4 py-3 text-right">Payout</th>
            </tr>
          </thead>
          <tbody>
            {displayFeed.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-4 py-8 text-center text-text-muted">
                  No bets to display
                </td>
              </tr>
            ) : (
              displayFeed.map((row) => (
                <tr key={row.id} className="border-b border-border/50 hover:bg-bg-panel/50 transition-colors">
                  <td className="px-4 py-3 text-white font-semibold">{row.game}</td>
                  <td className="px-4 py-3 text-text-muted">{row.user}</td>
                  <td className="px-4 py-3 text-right font-semibold">
                    <span className="text-text-muted">$</span> {row.bet.toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-center font-semibold">
                    {row.multiplier.toFixed(2)}×
                  </td>
                  <td className={`px-4 py-3 text-right font-bold ${row.win ? 'text-accent-green' : 'text-text-muted'}`}>
                    <span className="text-text-muted">$</span> {row.payout.toFixed(2)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default LiveFeed;
