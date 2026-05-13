import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import Dice from './games/Dice/Dice';
import HeadsTails from './games/HeadsTails/HeadsTails';
import Plinko from './games/Plinko/Plinko';
import Mines from './games/Mines/Mines';
import Roulette from './games/Roulette/Roulette';
import Sports from './pages/Sports';
import { BetSlipProvider } from './context/BetSlipContext';

function App() {
  return (
    <BetSlipProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="dice" element={<Dice />} />
            <Route path="heads-tails" element={<HeadsTails />} />
            <Route path="plinko" element={<Plinko />} />
            <Route path="mines" element={<Mines />} />
            <Route path="roulette" element={<Roulette />} />
            <Route path="sports" element={<Sports />} />
            {/* Catch all redirect to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </BetSlipProvider>
  );
}

export default App;
