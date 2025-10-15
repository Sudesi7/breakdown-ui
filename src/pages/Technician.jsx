// src/pages/Technician.jsx
import React, { useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";
import { FaTools, FaCheckCircle, FaClipboardList, FaSignOutAlt } from "react-icons/fa";

export default function Technician() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([
    { id: 1, issue: "Generator oil leak", status: "Pending" },
    { id: 2, issue: "Battery malfunction", status: "In Progress" },
  ]);

  const handleStatusUpdate = (id, newStatus) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, status: newStatus } : task))
    );
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/login", { replace: true });
    } catch (error) {
      alert("Error logging out: " + error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex flex-col items-center py-10 px-4">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-4xl">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
            <FaTools className="text-indigo-600" /> Technician Dashboard
          </h2>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-all"
          >
            <FaSignOutAlt /> Logout
          </button>
        </div>

        <h3 className="text-xl font-semibold text-gray-700 mb-4 flex items-center gap-2">
          <FaClipboardList className="text-purple-600" /> Assigned Tasks
        </h3>

        <div className="grid md:grid-cols-2 gap-6">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="border border-gray-200 shadow-md rounded-xl p-5 bg-gray-50 hover:shadow-xl transition-all"
            >
              <h4 className="font-bold text-lg text-gray-800 mb-2">{task.issue}</h4>
              <p className="text-sm text-gray-600 mb-3">
                <strong>Status:</strong> {task.status}
              </p>

              <div className="flex gap-3">
                <button
                  onClick={() => handleStatusUpdate(task.id, "In Progress")}
                  className="px-4 py-2 rounded-lg bg-yellow-400 hover:bg-yellow-500 text-white font-semibold transition"
                >
                  In Progress
                </button>
                <button
                  onClick={() => handleStatusUpdate(task.id, "Completed")}
                  className="px-4 py-2 rounded-lg bg-green-500 hover:bg-green-600 text-white font-semibold transition flex items-center gap-1"
                >
                  <FaCheckCircle /> Complete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
