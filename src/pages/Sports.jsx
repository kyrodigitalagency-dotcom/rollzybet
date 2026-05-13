import React, { useState } from 'react';
import { SPORTS_DATA } from '../data/sportsApi';
import { Trophy, Clock, Receipt } from 'lucide-react';
import { useBetSlip } from '../context/BetSlipContext';

const formatPrice = (price) => {
  return price > 0 ? `+${price}` : price;
};

const Sports = () => {
  const [activeSport, setActiveSport] = useState('All');
  const { addBet, bets, toggleBetSlip } = useBetSlip();

  // Group by sport_title
  const sportsGroups = SPORTS_DATA.reduce((acc, match) => {
    if (!acc[match.sport_title]) {
      acc[match.sport_title] = [];
    }
    acc[match.sport_title].push(match);
    return acc;
  }, {});

  const sportTitles = ['All', ...Object.keys(sportsGroups)];

  const handleBetClick = (match, outcomeName, price) => {
    addBet({
      matchId: match.id,
      matchName: `${match.home_team} vs ${match.away_team}`,
      sportTitle: match.sport_title,
      outcomeName,
      price
    });
  };

  const filteredMatches = activeSport === 'All' 
    ? SPORTS_DATA 
    : SPORTS_DATA.filter(m => m.sport_title === activeSport);

  return (
    <div className="flex-1 bg-bg-main p-4 md:p-8 overflow-y-auto relative">
      
      {/* Floating BetSlip Button for Mobile/Convenience */}
      {bets.length > 0 && (
        <button
          onClick={toggleBetSlip}
          className="fixed bottom-6 right-6 md:bottom-10 md:right-10 bg-[#1e5eb0] hover:bg-[#1a5196] text-white p-4 rounded-full shadow-lg z-40 transition-transform hover:scale-105 flex items-center gap-2"
        >
          <Receipt className="w-6 h-6" />
          <span className="font-bold">{bets.length}</span>
        </button>
      )}

      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <Trophy className="w-8 h-8 text-[#ff3366]" />
          <h1 className="text-3xl font-black text-white">Sports Betting</h1>
        </div>

        {/* Sport Filters */}
        <div className="flex overflow-x-auto gap-2 mb-8 pb-2">
          {sportTitles.map(title => (
            <button
              key={title}
              onClick={() => setActiveSport(title)}
              className={`whitespace-nowrap px-4 py-2 rounded-full font-semibold transition-colors ${
                activeSport === title 
                  ? 'bg-[#1e5eb0] text-white' 
                  : 'bg-bg-panel text-text-muted hover:bg-[#2b333f] hover:text-white'
              }`}
            >
              {title}
            </button>
          ))}
        </div>

        {/* Matches List */}
        <div className="flex flex-col gap-4">
          {filteredMatches.map(match => {
            // Get the first bookmaker as the primary source for odds display
            const primaryBookmaker = match.bookmakers[0];
            const markets = primaryBookmaker?.markets[0]?.outcomes || [];
            
            // Format time
            const date = new Date(match.commence_time);
            const timeString = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            const dateString = date.toLocaleDateString([], { month: 'short', day: 'numeric' });

            return (
              <div key={match.id} className="bg-bg-panel rounded-xl p-5 border border-border flex flex-col md:flex-row gap-4 justify-between items-center hover:border-[#1e5eb0]/50 transition-colors">
                
                {/* Match Info */}
                <div className="flex-1 w-full">
                  <div className="flex items-center gap-2 text-xs text-text-muted font-bold mb-3 uppercase tracking-wider">
                    <span className="text-[#1e5eb0]">{match.sport_title}</span>
                    <span>•</span>
                    <Clock className="w-3 h-3" />
                    <span>{dateString} {timeString}</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="text-white font-bold text-lg">{match.home_team}</div>
                    <div className="text-white font-bold text-lg">{match.away_team}</div>
                  </div>
                </div>

                {/* Odds Buttons */}
                <div className="flex w-full md:w-auto gap-2 mt-2 md:mt-0">
                  {markets.map((outcome, idx) => {
                    // Determine display label (1, 2, Draw)
                    let label = outcome.name;
                    if (outcome.name === 'Draw') label = 'Draw';
                    else if (outcome.name === match.home_team) label = '1';
                    else if (outcome.name === match.away_team) label = '2';
                    else label = outcome.name;

                    return (
                      <button
                        key={idx}
                        onClick={() => handleBetClick(match, outcome.name, outcome.price)}
                        className="flex-1 md:w-24 bg-bg-main hover:bg-[#1e5eb0] border border-border hover:border-[#1e5eb0] rounded-lg py-2 px-3 flex flex-col items-center justify-center transition-all group"
                      >
                        <span className="text-xs text-text-muted group-hover:text-white/80 font-medium truncate w-full text-center mb-1">
                          {label}
                        </span>
                        <span className="text-white font-bold">
                          {formatPrice(outcome.price)}
                        </span>
                      </button>
                    )
                  })}
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Sports;
