import React from 'react';

function ScoreDisplay({ scores }) {
  if (!scores || Object.keys(scores).length === 0) {
    return <div className="mt-8 text-gray-600">No scores yet.</div>;
  }

  return (
    <div className="mt-8 p-4 bg-blue-100 rounded-lg shadow-md w-full max-w-md">
      <h2 className="text-2xl font-bold text-blue-800 mb-4">Scores</h2>
      <ul className="list-disc list-inside">
        {Object.entries(scores).map(([playerId, score]) => (
          <li key={playerId} className="text-lg text-blue-700">
            {playerId}: {score}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ScoreDisplay;
