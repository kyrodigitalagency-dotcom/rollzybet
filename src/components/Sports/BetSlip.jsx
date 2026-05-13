import React from 'react';
import { useBetSlip } from '../../context/BetSlipContext';
import { Trash2, X } from 'lucide-react';

const BetSlip = () => {
  const { bets, removeBet, updateStake, clearBets, isOpen, setIsOpen } = useBetSlip();

  if (!isOpen) return null;

  const totalStake = bets.reduce((acc, bet) => acc + (parseFloat(bet.stake) || 0), 0);
  const totalPayout = bets.reduce((acc, bet) => acc + ((parseFloat(bet.stake) || 0) * bet.price), 0);

  return (
    <div className="fixed top-0 right-0 h-full w-[350px] bg-bg-card border-l border-border shadow-2xl z-50 flex flex-col animate-in slide-in-from-right">
      <div className="flex items-center justify-between p-4 border-b border-border bg-[#1a1f26]">
        <div className="flex items-center gap-2">
          <span className="font-bold text-white text-lg">Bet Slip</span>
          <span className="bg-[#1e5eb0] text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
            {bets.length}
          </span>
        </div>
        <button onClick={() => setIsOpen(false)} className="text-text-muted hover:text-white transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar flex flex-col gap-3">
        {bets.length === 0 ? (
          <div className="text-center text-text-muted mt-10">
            <p>Your bet slip is empty.</p>
            <p className="text-sm">Click on odds to add selections.</p>
          </div>
        ) : (
          bets.map((bet, idx) => (
            <div key={`${bet.matchId}-${idx}`} className="bg-bg-panel border border-border rounded-lg p-3 flex flex-col gap-2 relative group">
              <button
                onClick={() => removeBet(bet.matchId, bet.outcomeName)}
                className="absolute top-2 right-2 text-text-muted hover:text-[#ff3366] transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              
              <div className="pr-6">
                <div className="text-xs text-text-muted font-bold uppercase">{bet.sportTitle}</div>
                <div className="text-sm font-semibold text-white mt-1 leading-tight">{bet.matchName}</div>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-[#1e5eb0] font-bold text-sm">Pick: {bet.outcomeName}</span>
                  <span className="text-white font-bold">{bet.price > 0 ? `+${bet.price}` : bet.price}</span>
                </div>
              </div>

              <div className="mt-2 bg-[#12161b] rounded border border-border p-2 flex items-center justify-between">
                <span className="text-xs text-text-muted">Stake</span>
                <input
                  type="number"
                  value={bet.stake}
                  onChange={(e) => updateStake(bet.matchId, bet.outcomeName, e.target.value)}
                  placeholder="0.00"
                  className="bg-transparent text-right text-white font-bold outline-none w-24 text-sm"
                  min="0"
                  step="0.01"
                />
              </div>
              <div className="flex justify-between items-center mt-1 text-xs">
                <span className="text-text-muted">Est. Payout</span>
                <span className="text-[#4caf50] font-bold">
                  {((parseFloat(bet.stake) || 0) * bet.price).toFixed(2)}
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      {bets.length > 0 && (
        <div className="p-4 border-t border-border bg-[#1a1f26]">
          <div className="flex justify-between items-center mb-2">
            <span className="text-text-muted text-sm font-bold">Total Stake</span>
            <span className="text-white font-bold">${totalStake.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center mb-4">
            <span className="text-text-muted text-sm font-bold">Total Est. Payout</span>
            <span className="text-[#4caf50] font-bold">${totalPayout.toFixed(2)}</span>
          </div>
          <button className="w-full bg-[#1e5eb0] hover:bg-[#1a5196] text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
            Place Bet
          </button>
          <button onClick={clearBets} className="w-full mt-2 py-2 text-text-muted hover:text-white transition-colors text-xs font-bold uppercase">
            Clear All
          </button>
        </div>
      )}
    </div>
  );
};

export default BetSlip;
