import React from 'react';
import { Menu, Search } from 'lucide-react';

const Header = ({ onMobileMenuToggle }) => {
  return (
    <header className="h-[60px] sticky top-0 z-40 bg-bg-main flex items-center justify-between px-4 shadow-md">
      
      {/* Left: Mobile Menu & Logo */}
      <div className="flex items-center gap-4">
        <button 
          onClick={onMobileMenuToggle}
          className="md:hidden text-text-muted hover:text-white transition-colors"
        >
          <Menu size={24} />
        </button>
        <div className="flex items-center">
          {/* Fake Stake Logo */}
          <span className="font-bold text-white text-2xl tracking-tight italic">RollzyBet</span>
        </div>
      </div>

      {/* Center: Search (Desktop) */}
      <div className="hidden md:flex flex-1 max-w-md mx-8">
        <div className="relative w-full">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-text-muted">
            <Search size={16} />
          </div>
          <input 
            type="text" 
            placeholder="Search your game..." 
            className="w-full bg-bg-card text-white text-sm rounded-full pl-10 pr-4 py-2 border border-transparent focus:border-border outline-none transition-colors"
          />
        </div>
      </div>

      {/* Right: Login/Register Actions */}
      <div className="flex items-center gap-3">
        <button className="text-sm font-semibold text-white hover:text-gray-300 transition-colors hidden sm:block">
          Login
        </button>
        <button className="bg-bg-button hover:bg-bg-button-hover text-white text-sm font-semibold px-4 py-2 rounded transition-colors">
          Register
        </button>
      </div>

    </header>
  );
};

export default Header;
