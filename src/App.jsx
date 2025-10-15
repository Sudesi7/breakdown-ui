// src/App.jsx
import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Reporter from "./pages/Reporter";
import Manager from "./pages/Manager";
import Technician from "./pages/Technician";
import Login from "./pages/Login";
import Register from "./pages/Register";
import LandingPage from "./pages/Landpage"; // ✅ Added
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";

function App() {
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    // ✅ Listen for Firebase auth state
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setCheckingAuth(false);
    });
    return () => unsubscribe();
  }, []);

  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center text-lg font-semibold text-gray-700">
        Checking authentication...
      </div>
    );
  }

  return (
    <BrowserRouter>
      <main className="min-h-screen bg-gray-50">
        <Routes>
          {/* ✅ Landing page for visitors */}
          <Route path="/" element={<LandingPage />} />

          {/* ✅ Auth routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* ✅ Protected routes (only logged-in users) */}
          <Route
            path="/reporter"
            element={user ? <Reporter /> : <Navigate to="/login" replace />}
          />
          <Route
            path="/manager"
            element={user ? <Manager /> : <Navigate to="/login" replace />}
          />
          <Route
            path="/technician"
            element={user ? <Technician /> : <Navigate to="/login" replace />}
          />

          {/* ✅ Catch-all redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
