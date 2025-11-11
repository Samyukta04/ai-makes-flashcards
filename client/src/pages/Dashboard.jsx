// src/pages/Dashboard.jsx
import React, { useState } from "react";
import Navbar from "../components/Navbar";
import FlashcardGrid from "../components/FlashcardGrid";

const Dashboard = () => {
  const [flashcards, setFlashcards] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setLoading(true);

    const formData = new FormData();
    formData.append("pdf", file);

    const res = await fetch("http://127.0.0.1:5000/api/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    setFlashcards(data.flashcards || []);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-100 to-purple-100">
      <Navbar />
      <div className="max-w-3xl mx-auto p-6 text-center">
        <h2 className="text-3xl font-semibold text-indigo-800 mb-4">
          Upload your PDF
        </h2>
        <input
          type="file"
          accept="application/pdf"
          onChange={handleFileUpload}
          className="block mx-auto mb-8 text-indigo-600 font-medium"
        />
        {loading && <p className="text-gray-600">Generating flashcards...</p>}
        <FlashcardGrid flashcards={flashcards} />
      </div>
    </div>
  );
};

export default Dashboard;
