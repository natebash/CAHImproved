import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import BigScreen from './BigScreen';
import LandingPage from './LandingPage';

function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/game/:gameId" element={<App />} />
        <Route path="/big-screen" element={<BigScreen />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Router;