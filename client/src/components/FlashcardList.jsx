import React, { useState } from "react";

function Flashcard({ keyword, definition }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="relative w-full h-40 perspective cursor-pointer"
      onClick={() => setFlipped(!flipped)}
    >
      <div
        className={`absolute w-full h-full transition-transform duration-500 transform ${
          flipped ? "rotate-y-180" : ""
        }`}
      >
        {/* Front Side */}
        <div className="absolute w-full h-full backface-hidden bg-blue-500 text-white p-4 rounded shadow flex items-center justify-center text-center">
          <h2 className="font-bold text-lg">{keyword}</h2>
        </div>

        {/* Back Side */}
        <div className="absolute w-full h-full backface-hidden rotate-y-180 bg-white text-gray-900 p-4 rounded shadow flex items-center justify-center text-center">
          <p>{definition}</p>
        </div>
      </div>
    </div>
  );
}

function FlashcardList({ flashcards }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Object.entries(flashcards).map(([keyword, definition], idx) => (
        <Flashcard key={idx} keyword={keyword} definition={definition} />
      ))}
    </div>
  );
}

export default FlashcardList;
