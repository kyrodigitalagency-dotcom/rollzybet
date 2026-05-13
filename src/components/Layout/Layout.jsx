import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import BetSlip from '../Sports/BetSlip';

const Layout = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-bg-main text-white">
      <Header onMobileMenuToggle={() => setMobileMenuOpen(!mobileMenuOpen)} />
      <div className="flex flex-1 overflow-hidden relative">
        {/* Mobile menu toggle behavior - simplified for now */}
        <div className={`md:block ${mobileMenuOpen ? 'block absolute z-50 h-full' : 'hidden'}`}>
           <Sidebar />
        </div>
        
        <main className="flex-1 overflow-y-auto custom-scrollbar p-4 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
        
        {/* Global Bet Slip overlay */}
        <BetSlip />
      </div>
    </div>
  );
};

export default Layout;
