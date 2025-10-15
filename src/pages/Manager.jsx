// src/pages/Manager.jsx
import React, { useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";

export default function Manager() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/");
    } catch (error) {
      console.error("Logout failed:", error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-indigo-200 flex flex-col">
      {/* Header */}
      <header className="flex justify-between items-center bg-blue-600 text-white px-6 py-4 shadow-md">
        <h1 className="text-2xl font-semibold">Manager Dashboard</h1>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="bg-white text-blue-600 px-4 py-2 rounded-md font-medium hover:bg-blue-100 transition"
          >
            Menu
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-500 px-4 py-2 rounded-md hover:bg-red-600 transition"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </header>

      {/* Sidebar Menu */}
      {menuOpen && (
        <aside className="bg-white shadow-md w-64 p-4 mt-4 ml-4 rounded-lg absolute z-10">
          <h2 className="text-xl font-bold text-blue-700 mb-3">Menu</h2>
          <ul className="space-y-2">
            <li>
              <button
                onClick={() => {
                  setActiveSection("reports");
                  setMenuOpen(false);
                }}
                className="w-full text-left px-3 py-2 rounded-md hover:bg-blue-100 transition"
              >
                Reports
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  setActiveSection("employees");
                  setMenuOpen(false);
                }}
                className="w-full text-left px-3 py-2 rounded-md hover:bg-blue-100 transition"
              >
                Employee Management
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  setActiveSection("tasks");
                  setMenuOpen(false);
                }}
                className="w-full text-left px-3 py-2 rounded-md hover:bg-blue-100 transition"
              >
                Task Management
              </button>
            </li>
          </ul>
        </aside>
      )}

      {/* Main Content */}
      <main className="flex-1 p-8 relative z-0">
        {activeSection === "home" && (
          <div className="bg-white rounded-xl shadow-md p-8">
            <h2 className="text-2xl font-bold text-blue-700 mb-4">Welcome, Manager!</h2>
            <p className="text-gray-600">
              Use the menu to navigate through reports, employee management, and tasks.
            </p>
          </div>
        )}

        {/* Reports Section */}
        {activeSection === "reports" && (
          <div className="bg-white rounded-xl shadow-md p-8">
            <h2 className="text-2xl font-bold text-blue-700 mb-4">Reporter Messages</h2>
            <ul className="space-y-4">
              <li className="border-l-4 border-blue-500 bg-blue-50 p-3 rounded-md">
                <p><strong>Reporter 1:</strong> Generator breakdown at site A.</p>
              </li>
              <li className="border-l-4 border-blue-500 bg-blue-50 p-3 rounded-md">
                <p><strong>Reporter 2:</strong> Maintenance required for Unit B.</p>
              </li>
              <li className="border-l-4 border-blue-500 bg-blue-50 p-3 rounded-md">
                <p><strong>Reporter 3:</strong> Technician requested replacement parts.</p>
              </li>
            </ul>
          </div>
        )}

        {/* Employee Management Section */}
        {activeSection === "employees" && (
          <div className="bg-white rounded-xl shadow-md p-8">
            <h2 className="text-2xl font-bold text-blue-700 mb-4">All Employees</h2>
            <table className="w-full border-collapse border border-gray-200">
              <thead className="bg-blue-100">
                <tr>
                  <th className="border border-gray-200 px-4 py-2">Name</th>
                  <th className="border border-gray-200 px-4 py-2">Role</th>
                  <th className="border border-gray-200 px-4 py-2">Email</th>
                </tr>
              </thead>
              <tbody>
                <tr className="hover:bg-gray-50">
                  <td className="border border-gray-200 px-4 py-2">John Doe</td>
                  <td className="border border-gray-200 px-4 py-2">Technician</td>
                  <td className="border border-gray-200 px-4 py-2">john@example.com</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="border border-gray-200 px-4 py-2">Jane Smith</td>
                  <td className="border border-gray-200 px-4 py-2">Reporter</td>
                  <td className="border border-gray-200 px-4 py-2">jane@example.com</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* Task Management Section */}
        {activeSection === "tasks" && (
          <div className="bg-white rounded-xl shadow-md p-8">
            <h2 className="text-2xl font-bold text-blue-700 mb-4">Task Management</h2>

            {/* Task Form */}
            <form className="space-y-4 mb-8">
              <div>
                <label className="block text-gray-700 font-medium mb-2">Task Title</label>
                <input
                  type="text"
                  placeholder="Enter task title"
                  className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Assign To</label>
                <select className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-400 outline-none">
                  <option>Select Employee</option>
                  <option>John Doe</option>
                  <option>Jane Smith</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Description</label>
                <textarea
                  placeholder="Enter task details"
                  className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
                  rows="3"
                ></textarea>
              </div>
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
              >
                Assign Task
              </button>
            </form>

            {/* Task List */}
            <h3 className="text-xl font-semibold text-blue-700 mb-3">All Tasks</h3>
            <ul className="space-y-3">
              <li className="border-l-4 border-green-500 bg-green-50 p-3 rounded-md">
                <p><strong>Task:</strong> Fix Generator A</p>
                <p><strong>Assigned To:</strong> John Doe</p>
              </li>
              <li className="border-l-4 border-yellow-500 bg-yellow-50 p-3 rounded-md">
                <p><strong>Task:</strong> Inspect Unit B</p>
                <p><strong>Assigned To:</strong> Jane Smith</p>
              </li>
            </ul>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="text-center py-4 bg-blue-600 text-white">
        © {new Date().getFullYear()} Breakdown Management System. All rights reserved.
      </footer>
    </div>
  );
}
