import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import axios from 'axios';
import BlackCardDisplay from './components/BlackCardDisplay';
import WhiteCardHand from './components/WhiteCardHand';
import CustomWhiteCardForm from './components/CustomWhiteCardForm';
import ScoreDisplay from './components/ScoreDisplay';
import './index.css'; // Ensure Tailwind CSS is imported

const socket = io();

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error: error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo: errorInfo });
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-red-100 flex items-center justify-center text-red-800 text-xl p-4">
          <h2>Something went wrong.</h2>
          <details style={{ whiteSpace: 'pre-wrap' }}>
            {this.state.error && this.state.error.toString()}
            <br />
            {this.state.errorInfo && this.state.errorInfo.componentStack}
          </details>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  const [blackCard, setBlackCard] = useState(null);
  const [whiteCards, setWhiteCards] = useState([]);
  const [selectedWhiteCards, setSelectedWhiteCards] = useState([]);
  const [gameState, setGameState] = useState({});
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch black card
        const blackCardResponse = await axios.get('/api/black-card');
        setBlackCard(blackCardResponse.data);

        // Fetch white cards hand
        const whiteCardsResponse = await axios.get('/api/white-cards/hand');
        setWhiteCards(whiteCardsResponse.data);
      } catch (err) {
        setError('Failed to fetch game data.');
        console.error('Error fetching game data:', err);
      }
    };

    fetchData();

    socket.on('gameStateUpdate', (newGameState) => {
      setGameState(newGameState);
      setBlackCard(newGameState.currentBlackCard);
    });

    socket.on('scoreUpdate', (newScores) => {
      setGameState(prevState => ({ ...prevState, scores: newScores }));
    });

    return () => {
      socket.off('gameStateUpdate');
    };
  }, []);

  const handleCardSelect = (card) => {
    const isSelected = selectedWhiteCards.some(c => c.id === card.id);
    const blanksNeeded = blackCard ? blackCard.blanks : 1; // Default to 1 if blackCard not loaded

    if (isSelected) {
      setSelectedWhiteCards(selectedWhiteCards.filter(c => c.id !== card.id));
    } else {
      if (selectedWhiteCards.length < blanksNeeded) {
        setSelectedWhiteCards([...selectedWhiteCards, card]);
      } else if (blanksNeeded === 1) {
        // If only one blank, replace the selected card
        setSelectedWhiteCards([card]);
      }
    }
  };

  const handleSubmit = async () => {
    if (!blackCard || selectedWhiteCards.length !== blackCard.blanks) {
      alert(`Please select exactly ${blackCard.blanks} white card(s).`);
      return;
    }

    try {
      // For now, using a dummy playerId and blackCardId
      const playerId = 'player1'; 
      const submittedWhiteCardIds = selectedWhiteCards.map(card => card.id);

      await axios.post('/api/submit-white-cards', {
        playerId,
        blackCardId: blackCard.id,
        submittedWhiteCardIds,
      });
      alert('Cards submitted successfully!');
      // Optionally, clear selected cards or fetch new hand
      setSelectedWhiteCards([]);
    } catch (err) {
      setError('Failed to submit cards.');
      console.error('Error submitting cards:', err);
    }
  };

  if (error) {
    return <div className="min-h-screen bg-red-100 flex items-center justify-center text-red-800 text-xl">Error: {error}</div>;
  }

  const isSubmitEnabled = blackCard && selectedWhiteCards.length === blackCard.blanks;

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">CAH Game Client</h1>
        <BlackCardDisplay card={blackCard} />
        <WhiteCardHand cards={whiteCards} onCardSelect={handleCardSelect} selectedCards={selectedWhiteCards} />
        
        <button
          onClick={handleSubmit}
          disabled={!isSubmitEnabled}
          className={`mt-8 px-6 py-3 rounded-lg text-white font-semibold ${isSubmitEnabled ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-400 cursor-not-allowed'}`}
        >
          Submit Cards
        </button>

        {selectedWhiteCards.length > 0 && (
          <div className="mt-4 p-4 bg-blue-100 rounded-lg">
            <p>Selected Cards: {selectedWhiteCards.map(c => c.text).join(', ')}</p>
          </div>
        )}

        <CustomWhiteCardForm />
        <ScoreDisplay scores={gameState.scores} />
      </div>
    </ErrorBoundary>
  );
}

export default App;