import React from 'react';
import { NavLink } from 'react-router-dom';
import { Dices, Coins, CircleDot, Bomb } from 'lucide-react';
import { motion } from 'framer-motion';

const navItems = [
  { name: 'Dice', path: '/dice', icon: Dices },
  { name: 'Heads', path: '/heads-tails', icon: Coins },
  { name: 'Plinko', path: '/plinko', icon: CircleDot },
  { name: 'Mines', path: '/mines', icon: Bomb },
];

const BottomBar = () => {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 glass-panel border-t border-x-0 border-b-0 z-50 flex items-center justify-around px-2">
      {navItems.map((item) => (
        <NavLink
          key={item.name}
          to={item.path}
          className={({ isActive }) =>
            `relative flex flex-col items-center justify-center w-16 h-14 rounded-xl transition-all duration-200 ${
              isActive ? 'text-accent-cyan' : 'text-text-muted hover:text-text-primary'
            }`
          }
        >
          {({ isActive }) => (
            <>
              {isActive && (
                <motion.div
                  layoutId="mobileActiveTab"
                  className="absolute inset-0 bg-accent-cyan/10 rounded-xl border border-accent-cyan/20"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <item.icon size={20} className={isActive ? 'mb-1' : 'mb-1 opacity-70'} />
              <span className="text-[10px] font-syne font-medium uppercase">{item.name}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
};

export default BottomBar;
