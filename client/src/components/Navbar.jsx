// src/components/Navbar.jsx
import React from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    signOut(auth);
    navigate("/");
  };

  return (
    <nav className="bg-white/40 backdrop-blur-lg shadow-md p-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-indigo-700">Flashcard SaaS</h1>
      <button
        onClick={handleLogout}
        className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
      >
        Logout
      </button>
    </nav>
  );
};

export default Navbar;
