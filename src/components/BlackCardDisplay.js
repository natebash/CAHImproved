import React from 'react';

function BlackCardDisplay({ card }) {
  if (!card) {
    return <div className="p-4 bg-gray-800 text-white rounded-lg shadow-lg text-center text-xl">Loading Black Card...</div>;
  }

  return (
    <div className="p-4 bg-gray-800 text-white rounded-lg shadow-lg text-center">
      <p className="text-2xl font-semibold">{card.text}</p>
      {card.blanks > 0 && (
        <p className="text-sm mt-2">Pick {card.blanks}</p>
      )}
    </div>
  );
}

export default BlackCardDisplay;
