import React from 'react';
import { NavLink, useLocation, Link } from 'react-router-dom';
import { Dices, Coins, CircleDot, Bomb, Drumstick, LineChart, Scissors, Disc, Trophy, Cherry } from 'lucide-react';
import { SPORTS_CATEGORIES } from '../../data/sportsApi';

const casinoNavItems = [
  { name: 'Dice', path: '/dice', icon: Dices },
  { name: 'Heads & Tails', path: '/heads-tails', icon: Coins },
  { name: 'Plinko', path: '/plinko', icon: CircleDot },
  { name: 'Mines', path: '/mines', icon: Bomb },
  { name: 'Chicken Road', path: '/chicken-road', icon: Drumstick },
  { name: 'Limbo', path: '/limbo', icon: LineChart },
  { name: 'RPS', path: '/rps', icon: Scissors },
  { name: 'Roulette', path: '/roulette', icon: Disc },
];

const Sidebar = () => {
  const location = useLocation();
  const isSports = location.pathname.startsWith('/sports');

  return (
    <aside className="w-[240px] hidden md:flex flex-col bg-bg-card h-screen sticky top-0 overflow-y-auto custom-scrollbar border-r border-border shadow-lg z-50">
      
      {/* Casino / Sports Toggle */}
      <div className="p-4 mt-2">
        <div className="flex bg-[#1a1f26] p-1 rounded-lg border border-border">
          <Link
            to="/"
            className={`flex-1 py-2 text-center rounded-md flex items-center justify-center gap-2 font-bold text-sm transition-all ${
              !isSports ? 'bg-[#1e5eb0] text-white shadow' : 'text-text-muted hover:text-white'
            }`}
          >
            <Cherry size={16} /> Casino
          </Link>
          <Link
            to="/sports"
            className={`flex-1 py-2 text-center rounded-md font-bold text-sm transition-all ${
              isSports ? 'bg-[#1e5eb0] text-white shadow' : 'text-text-muted hover:text-white'
            }`}
          >
            Sports
          </Link>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-2 space-y-1">
        <div className="px-4 mb-2 flex items-center justify-between">
          <span className="text-sm font-bold text-text-muted">
            {isSports ? 'Sportsbook' : 'Casino'}
          </span>
        </div>
        
        <div className="px-2">
          {!isSports ? (
            casinoNavItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded transition-colors group ${
                    isActive ? 'bg-bg-panel text-white font-semibold' : 'text-text-muted hover:bg-bg-panel hover:text-white font-semibold'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <item.icon size={16} className={isActive ? 'text-white' : 'text-text-muted group-hover:text-white'} />
                    <span className="text-sm">{item.name}</span>
                  </>
                )}
              </NavLink>
            ))
          ) : (
            <>
              {SPORTS_CATEGORIES.slice(0, 15).map((cat) => (
                <button
                  key={cat.key}
                  className="flex items-center gap-3 px-3 py-2.5 rounded transition-colors group text-text-muted hover:bg-bg-panel hover:text-white font-semibold w-full text-left"
                >
                  <span className="text-sm truncate w-full">{cat.title}</span>
                </button>
              ))}
            </>
          )}
        </div>
      </nav>

    </aside>
  );
};

export default Sidebar;
