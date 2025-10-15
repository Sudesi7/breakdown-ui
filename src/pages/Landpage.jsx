import React from "react";
import { useNavigate } from "react-router-dom";
import { FaCogs, FaUserShield, FaSyncAlt, FaChartLine } from "react-icons/fa";
import landImage from "../asset/land.webp"; // ✅ Make sure image exists in this path

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-gray-900">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-6 bg-white/90 shadow-md backdrop-blur-sm rounded-b-2xl">
        <h1
          onClick={() => navigate("/")}
          className="text-2xl font-bold text-indigo-600 cursor-pointer hover:text-indigo-800 transition"
        >
          Breakdown System
        </h1>

        <div className="flex gap-4">
          <button
            onClick={() => navigate("/login")}
            className="px-5 py-2 rounded-md border border-indigo-600 text-indigo-600 font-semibold hover:bg-indigo-600 hover:text-white transition"
          >
            Log in
          </button>
          <button
            onClick={() => navigate("/register")}
            className="px-5 py-2 rounded-md bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
          >
            Sign up
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col lg:flex-row items-center justify-between px-10 lg:px-20 py-20 text-white">
        {/* Text Section */}
        <div className="max-w-xl mb-12 lg:mb-0">
          <h2 className="text-5xl font-extrabold leading-tight mb-6 drop-shadow-lg">
            Real-time Breakdown <br /> Reporting & Maintenance
          </h2>
          <p className="text-lg text-gray-100 mb-8">
            Simplify maintenance workflows with instant reporting, real-time
            synchronization, and role-based access — all in one smart system.
          </p>
          <div className="flex gap-4">
            <button
              onClick={() => navigate("/login")}
              className="px-6 py-3 rounded-md bg-white text-indigo-700 font-semibold hover:bg-gray-200 transition"
            >
              Get Started
            </button>
            <button
              onClick={() => navigate("/register")}
              className="px-6 py-3 rounded-md border border-white text-white font-semibold hover:bg-white hover:text-indigo-700 transition"
            >
              Sign up
            </button>
          </div>
        </div>

        {/* Image Section */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl w-full max-w-lg">
          <img
            src={landImage}
            alt="Breakdown System Illustration"
            className="w-full h-auto object-cover"
          />
          <div className="absolute top-4 left-4 bg-white/90 px-4 py-2 rounded-full shadow-md text-sm font-medium text-indigo-700">
            🚀 Active 2k+ Users
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20 px-8 text-center rounded-t-3xl shadow-inner">
        <h3 className="text-3xl font-bold text-gray-800 mb-12">
          Powerful System Features
        </h3>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 max-w-6xl mx-auto">
          {[
            {
              icon: <FaSyncAlt className="text-indigo-600 text-3xl mb-3" />,
              title: "Real-time Sync",
              desc: "Get instant updates across all devices with live Firebase integration.",
            },
            {
              icon: <FaUserShield className="text-indigo-600 text-3xl mb-3" />,
              title: "Role-based Access",
              desc: "Secure authentication with unique dashboards for each user role.",
            },
            {
              icon: <FaCogs className="text-indigo-600 text-3xl mb-3" />,
              title: "Complete Workflow",
              desc: "From reporting to assigning and resolving — track every breakdown seamlessly.",
            },
            {
              icon: <FaChartLine className="text-indigo-600 text-3xl mb-3" />,
              title: "Smart Analytics",
              desc: "Gain insights with audit trails and performance visualizations.",
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="bg-gray-50 rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1"
            >
              <div className="flex flex-col items-center">
                {feature.icon}
                <h4 className="text-lg font-semibold text-indigo-700 mb-2">
                  {feature.title}
                </h4>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-100 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 mt-10 shadow-inner">
        © {new Date().getFullYear()} Breakdown System — All rights reserved.
      </footer>
    </div>
  );
}
