// src/pages/Reporter.jsx
import React, { useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";
import { FaBug, FaSignOutAlt, FaClipboardList } from "react-icons/fa";

export default function Reporter() {
  const [breakdowns, setBreakdowns] = useState([]);
  const [issue, setIssue] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!issue.trim()) return;
    setBreakdowns((prev) => [
      ...prev,
      { id: Date.now(), issue, status: "Pending" },
    ]);
    setIssue("");
  };

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500 flex flex-col items-center py-10 px-4">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-3xl">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
            <FaBug className="text-pink-600" /> Reporter Dashboard
          </h2>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-all"
          >
            <FaSignOutAlt /> Logout
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mb-6">
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Describe breakdown..."
              value={issue}
              onChange={(e) => setIssue(e.target.value)}
              className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-pink-400"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-pink-600 text-white rounded-lg font-semibold hover:bg-pink-700 transition"
            >
              Submit
            </button>
          </div>
        </form>

        <h3 className="text-lg font-semibold text-gray-700 flex items-center gap-2 mb-3">
          <FaClipboardList /> Submitted Reports
        </h3>

        <ul className="space-y-3">
          {breakdowns.map((b) => (
            <li
              key={b.id}
              className="bg-gray-50 border border-gray-200 p-4 rounded-lg shadow-sm flex justify-between"
            >
              <span>{b.issue}</span>
              <span
                className={`font-semibold ${
                  b.status === "Pending" ? "text-yellow-500" : "text-green-500"
                }`}
              >
                {b.status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
