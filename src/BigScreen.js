import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import BlackCardDisplay from './components/BlackCardDisplay';
import ScoreDisplay from './components/ScoreDisplay';
import './index.css';

const socket = io('http://localhost:5000');

function BigScreen() {
  const [gameState, setGameState] = useState({});
  const [error, setError] = useState(null);

  useEffect(() => {
    socket.on('gameStateUpdate', (newGameState) => {
      setGameState(newGameState);
    });

    socket.on('voteUpdate', ({ submissionId, votes }) => {
      setGameState(prevState => ({
        ...prevState,
        votes: {
          ...prevState.votes,
          [submissionId]: votes,
        },
      }));
    });

    socket.on('scoreUpdate', (newScores) => {
      setGameState(prevState => ({ ...prevState, scores: newScores }));
    });

    return () => {
      socket.off('gameStateUpdate');
      socket.off('voteUpdate');
      socket.off('scoreUpdate');
    };
  }, []);

  if (error) {
    return <div className="min-h-screen bg-red-100 flex items-center justify-center text-red-800 text-xl">Error: {error}</div>;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-8">
      <h1 className="text-6xl font-bold mb-12">CAH Big Screen</h1>
      
      <div className="w-full max-w-4xl mb-12">
        <BlackCardDisplay card={gameState.currentBlackCard} />
      </div>

      <div className="w-full max-w-4xl grid grid-cols-2 gap-8">
        <div>
          <h2 className="text-4xl font-bold mb-6">Submissions</h2>
          <div className="space-y-4">
            {gameState.submittedWhiteCards && gameState.submittedWhiteCards.map((submission, index) => (
              <div key={index} className="bg-gray-800 p-6 rounded-lg shadow-lg">
                <p className="text-2xl">{submission.submittedWhiteCardIds.join(', ')}</p>
                <p className="text-lg mt-2">Votes: {gameState.votes[submission.blackCardId] || 0}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <ScoreDisplay scores={gameState.scores} />
        </div>
      </div>
    </div>
  );
}

export default BigScreen;