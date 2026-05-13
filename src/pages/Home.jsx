import React from 'react';
import { Link } from 'react-router-dom';
import { Dices, Coins, CircleDot, Bomb, Disc, Trophy, ArrowRight, Cherry, Crosshair, Gamepad2, Snowflake, Swords, ArrowRightCircle, Target } from 'lucide-react';
import LiveFeed from '../components/UI/LiveFeed';

const GAMES = [
  { id: 'dice', name: 'Dice', icon: Dices, path: '/dice', image: '/dice-cover.png' },
  { id: 'heads-tails', name: 'Heads & Tails', icon: Coins, path: '/heads-tails', image: '/heads-tails.png' },
  { id: 'plinko', name: 'Plinko', icon: CircleDot, path: '/plinko' },
  { id: 'mines', name: 'Mines', icon: Bomb, path: '/mines' },
  { id: 'roulette', name: 'Roulette', icon: Disc, path: '/roulette', image: '/roulette-cover.png' },
  { id: 'sports', name: 'Sports', icon: Trophy, path: '/sports' },
];

const SPORTS_HOME = [
  { id: 'soccer', name: 'SOCCER', icon: Disc, color: 'from-green-900 to-green-600', link: '/sports' },
  { id: 'baseball', name: 'BASEBALL', icon: CircleDot, color: 'from-red-900 to-red-600', link: '/sports' },
  { id: 'tennis', name: 'TENNIS', icon: Trophy, color: 'from-blue-900 to-blue-600', link: '/sports' },
  { id: 'cricket', name: 'CRICKET', icon: Target, color: 'from-orange-900 to-orange-600', link: '/sports' },
];

const Home = () => {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-10 pb-24 md:pb-8 text-white">
      
      {/* Hero / Banner */}
      <div className="bg-bg-card rounded-xl p-8 flex flex-col md:flex-row justify-between items-center min-h-[250px] shadow border border-border overflow-hidden relative gap-8">
        <div className="z-10 relative flex-1">
          <h1 className="text-4xl font-black mb-4 leading-tight">
            Experience Betting<br/>Without Boundaries
          </h1>
          <div className="flex items-center gap-4 mt-6">
            <button className="bg-[#4caf50] hover:bg-[#43a047] text-white font-bold py-2.5 px-6 rounded-md transition-colors flex items-center gap-2 text-sm">
              Register <ArrowRight className="w-4 h-4" />
            </button>
            <span className="text-text-muted text-sm font-semibold">Or</span>
            <div className="flex items-center gap-2">
              {/* Fake Social Icons */}
              <div className="bg-[#2b333f] w-8 h-8 rounded-full flex items-center justify-center cursor-pointer hover:bg-[#36404f]">
                 <span className="font-bold text-xs">G</span>
              </div>
              <div className="bg-[#2b333f] w-8 h-8 rounded-full flex items-center justify-center cursor-pointer hover:bg-[#36404f]">
                 <span className="font-bold text-xs">f</span>
              </div>
            </div>
          </div>
        </div>

        {/* Casino & Sports Cards */}
        <div className="z-10 flex gap-4 w-full md:w-auto h-48 md:h-64">
           <Link to="/" className="flex-1 w-full md:w-56 bg-gradient-to-b from-[#1e5eb0] to-[#12386a] rounded-xl overflow-hidden border border-[#2c77d9] group relative hover:scale-[1.02] transition-transform">
             <div className="absolute inset-0 opacity-40 mix-blend-overlay" style={{backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '10px 10px'}}></div>
             <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent flex items-center justify-center gap-2">
               <Cherry className="text-white w-5 h-5" />
               <span className="font-bold text-lg">Casino</span>
               <ArrowRight className="w-4 h-4 text-white/50 group-hover:translate-x-1 transition-transform" />
             </div>
           </Link>
           <Link to="/sports" className="flex-1 w-full md:w-56 bg-gradient-to-b from-[#2b333f] to-[#1a1f26] rounded-xl overflow-hidden border border-border group relative hover:scale-[1.02] transition-transform">
             <div className="absolute inset-0 opacity-20 mix-blend-overlay" style={{backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '10px 10px'}}></div>
             <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent flex items-center justify-center gap-2">
               <Trophy className="text-white w-5 h-5" />
               <span className="font-bold text-lg">Sportsbook</span>
               <ArrowRight className="w-4 h-4 text-white/50 group-hover:translate-x-1 transition-transform" />
             </div>
           </Link>
        </div>
      </div>

      {/* Stake Originals Grid */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <Cherry className="w-5 h-5 text-[#1e5eb0]" />
          <h2 className="text-xl font-bold">Originals</h2>
          <span className="text-sm font-semibold text-text-muted hover:text-white cursor-pointer transition-colors ml-2">View All</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {GAMES.map((game) => (
            <Link key={game.id} to={game.path} className="group">
              <div className="bg-bg-card aspect-[3/4] rounded-lg border border-border flex flex-col items-center justify-center relative overflow-hidden transition-transform group-hover:-translate-y-1">
                
                {game.image ? (
                  <img src={game.image} alt={game.name} className="absolute inset-0 w-full h-full object-cover" />
                ) : (
                  <div className="p-4 flex flex-col items-center justify-center w-full h-full bg-gradient-to-b from-[#1e5eb0] to-[#12386a]">
                    <game.icon size={48} className="text-white/80 group-hover:text-white transition-colors mb-4" />
                    <span className="font-black text-sm text-center tracking-widest">{game.name.toUpperCase()}</span>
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

      {/* Sportsbook Section */}
      <div className="mt-8">
        <div className="flex items-center gap-3 mb-4">
          <Trophy className="w-5 h-5 text-[#1e5eb0]" />
          <h2 className="text-xl font-bold">Sportsbook</h2>
          <Link to="/sports" className="text-sm font-semibold text-text-muted hover:text-white transition-colors ml-2">View All</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
          {SPORTS_HOME.map((sport) => (
            <Link key={sport.id} to={sport.link} className="group">
               <div className={`aspect-[3/4] rounded-lg border border-border flex flex-col items-center justify-center relative overflow-hidden transition-transform group-hover:-translate-y-1 bg-gradient-to-t ${sport.color} p-4`}>
                  <div className="absolute inset-0 bg-black/40"></div>
                  <div className="relative z-10 flex flex-col items-center justify-center h-full w-full">
                    <sport.icon size={36} className="text-white mb-auto mt-4" strokeWidth={1.5} />
                    <span className="font-black text-xs text-center mt-auto tracking-wide">{sport.name}</span>
                  </div>
               </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Live Feed */}
      <div className="pt-8 border-t border-border mt-8">
        <LiveFeed />
      </div>

    </div>
  );
};

export default Home;
