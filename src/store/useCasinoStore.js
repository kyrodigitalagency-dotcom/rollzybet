import { create } from 'zustand';

export const useCasinoStore = create((set) => ({
  balance: 10000.00,
  betAmount: 1.00,
  betHistory: [],
  currentGame: null,
  isPlaying: false,

  setBetAmount: (amount) => set({ betAmount: Math.max(0, parseFloat(amount)) }),
  
  halfBet: () => set((state) => ({ betAmount: Math.max(0.01, state.betAmount / 2) })),
  
  doubleBet: () => set((state) => ({ betAmount: Math.min(state.balance, state.betAmount * 2) })),

  setCurrentGame: (game) => set({ currentGame: game }),
  
  setIsPlaying: (isPlaying) => set({ isPlaying }),

  placeBet: (game, result) => set((state) => {
    // result = { win: boolean, multiplier: number, payout: number }
    const newBalance = state.balance - state.betAmount + (result.win ? result.payout : 0);
    const historyEntry = {
      id: Date.now().toString() + Math.random().toString(36).substring(2, 9),
      game,
      bet: state.betAmount,
      multiplier: result.multiplier,
      payout: result.payout,
      time: Date.now(),
      win: result.win
    };

    return {
      balance: newBalance,
      betHistory: [historyEntry, ...state.betHistory].slice(0, 50), // Keep last 50
    };
  }),

  resetBalance: () => set({ balance: 10000.00 }),
}));
