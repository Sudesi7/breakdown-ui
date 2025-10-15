import React, { useState, useEffect } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";
import {
  FaUser,
  FaUserEdit,
  FaUserTie,
  FaTools,
  FaEnvelope,
  FaLock,
} from "react-icons/fa";
import registerImage from "../asset/register.webp"; // Ensure this image exists

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("reporter");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Auto-select role based on email content
  useEffect(() => {
    const lowerEmail = email.toLowerCase();
    if (lowerEmail.includes("manager")) {
      setRole("manager");
    } else if (lowerEmail.includes("tech")) {
      setRole("technician");
    } else {
      setRole("reporter");
    }
  }, [email]);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      await updateProfile(userCredential.user, {
        displayName: `${name} (${role})`,
      });
      alert("Registration successful!");
      navigate("/login", { replace: true });
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-6">
      {/* Left Section - Register Form */}
      <div className="bg-white shadow-2xl rounded-2xl p-8 md:w-1/2 w-full max-w-md">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-6">
          Create Account
        </h2>

        <form onSubmit={handleRegister} className="space-y-5">
          {/* Name Field */}
          <div className="relative">
            <FaUser className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />
          </div>

          {/* Email Field */}
          <div className="relative">
            <FaEnvelope className="absolute left-3 top-3 text-gray-400" />
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />
          </div>

          {/* Password Field */}
          <div className="relative">
            <FaLock className="absolute left-3 top-3 text-gray-400" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />
          </div>

          {/* Role Selection */}
          <div className="mt-4 flex justify-center gap-4 text-gray-700 flex-wrap">
            {/* Manager */}
            <div
              onClick={() => setRole("manager")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg cursor-pointer transition-all ${
                role === "manager"
                  ? "bg-indigo-100 text-indigo-600"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              <FaUserTie /> Manager
            </div>

            {/* Reporter */}
            <div
              onClick={() => setRole("reporter")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg cursor-pointer transition-all ${
                role === "reporter"
                  ? "bg-pink-100 text-pink-600"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              <FaUserEdit /> Reporter
            </div>

            {/* Technician */}
            <div
              onClick={() => setRole("technician")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg cursor-pointer transition-all ${
                role === "technician"
                  ? "bg-green-100 text-green-600"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              <FaTools /> Technician
            </div>
          </div>

          {/* Register Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 mt-6 rounded-lg text-white font-semibold flex items-center justify-center gap-2 transition-all ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700"
            }`}
          >
            {loading ? "Registering..." : "Create Account"}
          </button>
        </form>

        {/* Login Redirect */}
        <p className="text-center text-sm text-gray-600 mt-6">
          Already have an account?{" "}
          <button
            onClick={() => navigate("/login")}
            className="text-indigo-600 hover:text-indigo-800 font-semibold"
          >
            Login
          </button>
        </p>
      </div>

      {/* Right Section - Illustration */}
      <div className="hidden md:flex md:w-1/2 justify-center">
        <img
          src={registerImage}
          alt="Register Illustration"
          className="w-4/5 max-w-md rounded-2xl shadow-2xl animate-fade-in"
        />
      </div>
    </div>
  );
}
