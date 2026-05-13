import React, { createContext, useContext, useState } from 'react';

const BetSlipContext = createContext();

export const useBetSlip = () => useContext(BetSlipContext);

export const BetSlipProvider = ({ children }) => {
  const [bets, setBets] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  const addBet = (bet) => {
    setBets((prev) => {
      // Avoid duplicate bets (same match id and same outcome name)
      const exists = prev.find((b) => b.matchId === bet.matchId && b.outcomeName === bet.outcomeName);
      if (exists) return prev;
      return [...prev, { ...bet, stake: '' }];
    });
    setIsOpen(true);
  };

  const removeBet = (matchId, outcomeName) => {
    setBets((prev) => prev.filter((b) => !(b.matchId === matchId && b.outcomeName === outcomeName)));
    if (bets.length === 1) {
      setIsOpen(false);
    }
  };

  const updateStake = (matchId, outcomeName, stake) => {
    setBets((prev) =>
      prev.map((b) => {
        if (b.matchId === matchId && b.outcomeName === outcomeName) {
          return { ...b, stake };
        }
        return b;
      })
    );
  };

  const clearBets = () => {
    setBets([]);
    setIsOpen(false);
  };

  const toggleBetSlip = () => setIsOpen(!isOpen);

  return (
    <BetSlipContext.Provider
      value={{
        bets,
        addBet,
        removeBet,
        updateStake,
        clearBets,
        isOpen,
        setIsOpen,
        toggleBetSlip,
      }}
    >
      {children}
    </BetSlipContext.Provider>
  );
};
