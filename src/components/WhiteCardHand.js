import React from 'react';

function WhiteCardHand({ cards, onCardSelect, selectedCards }) {
  return (
    <div className="grid grid-cols-3 gap-4 mt-8">
      {cards.map((card) => {
        const isSelected = selectedCards.some(selectedCard => selectedCard.id === card.id);
        const cardClasses = `p-4 rounded-lg shadow-md cursor-pointer transition-colors duration-200 ${isSelected ? 'bg-blue-500 text-white' : 'bg-white text-gray-900 hover:bg-gray-200'}`;

        return (
          <div
            key={card.id}
            className={cardClasses}
            onClick={() => onCardSelect(card)}
          >
            <p className="text-lg">{card.text}</p>
          </div>
        );
      })}
    </div>
  );
}

export default WhiteCardHand;