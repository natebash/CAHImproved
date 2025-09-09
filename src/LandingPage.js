import React from 'react';
import { Link } from 'react-router-dom';

function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4">
      <h1 className="text-6xl font-bold mb-8">CAH Game</h1>
      <div className="space-y-4">
        <Link to="/create-game">
          <button className="w-64 px-6 py-3 bg-blue-600 rounded-lg text-white font-semibold hover:bg-blue-700 transition-colors duration-200">
            Create Game
          </button>
        </Link>
        <Link to="/join-game">
          <button className="w-64 px-6 py-3 bg-green-600 rounded-lg text-white font-semibold hover:bg-green-700 transition-colors duration-200">
            Join Game
          </button>
        </Link>
        <Link to="/big-screen">
          <button className="w-64 px-6 py-3 bg-purple-600 rounded-lg text-white font-semibold hover:bg-purple-700 transition-colors duration-200">
            Big Screen
          </button>
        </Link>
      </div>
    </div>
  );
}

export default LandingPage;