import React from 'react';
import { Link } from 'react-router-dom';
import { Dices, Coins, CircleDot, Bomb } from 'lucide-react';
import LiveFeed from '../components/UI/LiveFeed';

const GAMES = [
  { id: 'dice', name: 'Dice', icon: Dices, path: '/dice', image: '/dice-cover.png' },
  { id: 'heads-tails', name: 'Heads & Tails', icon: Coins, path: '/heads-tails', image: '/heads-tails.png' },
  { id: 'plinko', name: 'Plinko', icon: CircleDot, path: '/plinko' },
  { id: 'mines', name: 'Mines', icon: Bomb, path: '/mines' },
];

const Home = () => {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-10 pb-24 md:pb-8 text-white">
      
      {/* Hero / Banner */}
      <div className="bg-bg-card rounded-lg p-8 flex flex-col justify-center min-h-[250px] shadow border border-border overflow-hidden relative">
        <div className="z-10 relative">
          <h1 className="text-3xl font-bold mb-4">Welcome to RollzyBet</h1>
          <p className="text-text-muted max-w-md mb-6">
            Play the best crypto casino games. Fair, simple, and exactly what you asked for.
          </p>
          <button className="bg-bg-button hover:bg-bg-button-hover text-white font-semibold py-2 px-6 rounded transition-colors w-fit">
            Start Playing
          </button>
        </div>
      </div>

      {/* Stake Originals Grid */}
      <div>
        <h2 className="text-xl font-bold mb-4">RollzyBet Originals</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {GAMES.map((game) => (
            <Link key={game.id} to={game.path} className="group">
              <div className="bg-bg-card aspect-[3/4] rounded-lg border border-border flex flex-col items-center justify-center relative overflow-hidden transition-transform group-hover:-translate-y-1">
                
                {game.image ? (
                  <img src={game.image} alt={game.name} className="absolute inset-0 w-full h-full object-cover" />
                ) : (
                  <div className="p-4 flex flex-col items-center justify-center w-full h-full">
                    <game.icon size={48} className="text-text-muted group-hover:text-white transition-colors mb-4" />
                    <span className="font-bold text-sm text-center">{game.name}</span>
                  </div>
                )}
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                  <div className="bg-bg-button p-3 rounded-full text-white">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Live Feed */}
      <div>
        <LiveFeed />
      </div>

    </div>
  );
};

export default Home;
