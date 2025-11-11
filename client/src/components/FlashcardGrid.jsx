// src/components/FlashcardGrid.jsx
import React from "react";

const FlashcardGrid = ({ flashcards }) => {
  if (flashcards.length === 0) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
      {flashcards.map((card, index) => (
        <div
          key={index}
          className="bg-white shadow-lg rounded-2xl p-6 transform hover:scale-105 transition-all duration-200"
        >
          <h3 className="text-lg font-semibold text-indigo-700 mb-3">
            Q: {card.question}
          </h3>
          <p className="text-gray-700">A: {card.answer}</p>
        </div>
      ))}
    </div>
  );
};

export default FlashcardGrid;
