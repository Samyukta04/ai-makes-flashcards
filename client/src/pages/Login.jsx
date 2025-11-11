// src/pages/Login.jsx
import React from "react";
import { auth, provider } from "../firebase";
import { signInWithPopup } from "firebase/auth";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, provider);
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-blue-400 via-indigo-400 to-purple-500">
      <div className="bg-white/20 backdrop-blur-lg p-10 rounded-3xl shadow-2xl text-center max-w-md">
        <h1 className="text-4xl font-bold text-white mb-6">AI Flashcards</h1>
        <p className="text-white/90 mb-6">
          Upload your PDFs and get smart flashcards instantly.
        </p>
        <button
          onClick={handleLogin}
          className="bg-white text-indigo-600 font-semibold px-6 py-3 rounded-full hover:bg-indigo-100 transition"
        >
          Sign in with Google
        </button>
      </div>
    </div>
  );
};

export default Login;
