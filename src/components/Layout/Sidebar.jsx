import React from 'react';
import { NavLink } from 'react-router-dom';
import { Dices, Coins, CircleDot, Bomb, Drumstick, LineChart, Scissors } from 'lucide-react';

const navItems = [
  { name: 'Dice', path: '/dice', icon: Dices },
  { name: 'Heads & Tails', path: '/heads-tails', icon: Coins },
  { name: 'Plinko', path: '/plinko', icon: CircleDot },
  { name: 'Mines', path: '/mines', icon: Bomb },
  { name: 'Chicken Road', path: '/chicken-road', icon: Drumstick },
  { name: 'Limbo', path: '/limbo', icon: LineChart },
  { name: 'RPS', path: '/rps', icon: Scissors },
];

const Sidebar = () => {
  return (
    <aside className="w-[240px] hidden md:flex flex-col bg-bg-card h-screen sticky top-0 overflow-y-auto custom-scrollbar border-r border-border shadow-lg z-50">
      
      {/* Navigation */}
      <nav className="flex-1 py-4 space-y-1">
        <div className="px-4 mb-2 flex items-center justify-between">
          <span className="text-sm font-bold text-text-muted">Casino</span>
        </div>
        
        <div className="px-2">
          {navItems.map((item) => (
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
          ))}
        </div>
      </nav>

    </aside>
  );
};

export default Sidebar;
