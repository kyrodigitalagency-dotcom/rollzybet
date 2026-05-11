import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import Dice from './games/Dice/Dice';
import HeadsTails from './games/HeadsTails/HeadsTails';
import Plinko from './games/Plinko/Plinko';
import Mines from './games/Mines/Mines';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="dice" element={<Dice />} />
          <Route path="heads-tails" element={<HeadsTails />} />
          <Route path="plinko" element={<Plinko />} />
          <Route path="mines" element={<Mines />} />
          {/* Catch all redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
