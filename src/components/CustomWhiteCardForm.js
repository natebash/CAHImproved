import React, { useState } from 'react';
import axios from 'axios';

function CustomWhiteCardForm() {
  const [cardText, setCardText] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    if (!cardText.trim()) {
      setError('Card text cannot be empty.');
      return;
    }

    try {
      const response = await axios.post('/api/add-white-card', {
        text: cardText,
      });
      setMessage(response.data.message);
      setCardText(''); // Clear the input field
    } catch (err) {
      setError('Failed to add custom white card.');
      console.error('Error adding custom white card:', err);
    }
  };

  return (
    <div className="mt-8 p-6 bg-white rounded-lg shadow-md w-full max-w-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Add Custom White Card</h2>
      <form onSubmit={handleSubmit}>
        <textarea
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows="3"
          placeholder="Enter your white card text here..."
          value={cardText}
          onChange={(e) => setCardText(e.target.value)}
        ></textarea>
        <button
          type="submit"
          className="mt-4 w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-200"
        >
          Add Card
        </button>
      </form>
      {message && <p className="mt-4 text-green-600 text-center">{message}</p>}
      {error && <p className="mt-4 text-red-600 text-center">{error}</p>}
    </div>
  );
}

export default CustomWhiteCardForm;