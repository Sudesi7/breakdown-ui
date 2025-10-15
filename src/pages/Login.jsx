import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";
import {
  FaUser,
  FaLock,
  FaSignInAlt,
  FaUserTie,
  FaUserEdit,
  FaTools,
} from "react-icons/fa";
import loginImage from "../asset/login-illustration.png"; // ✅ Ensure this image exists

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState(""); // manual selection
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!role) {
      alert("Please select your role (Manager, Reporter, or Technician)");
      return;
    }

    setLoading(true);
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      // Navigate based on selected role
      if (role === "manager") {
        navigate("/manager", { replace: true });
      } else if (role === "technician") {
        navigate("/technician", { replace: true });
      } else {
        navigate("/reporter", { replace: true });
      }
    } catch (error) {
      alert(error.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-6">
      {/* Left Side: Login Form */}
      <div className="bg-white shadow-2xl rounded-2xl p-8 md:w-1/2 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6 flex items-center justify-center gap-2">
          <FaSignInAlt className="text-indigo-600" /> Login
        </h2>

        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email Field */}
          <div className="relative">
            <FaUser className="absolute left-3 top-3 text-gray-400" />
            <input
              type="email"
              placeholder="Enter your email"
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
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />
          </div>

          {/* Role Selection */}
          <div className="mt-4 flex flex-wrap justify-center gap-4 text-gray-700">
            {/* Manager */}
            <div
              className={`flex items-center gap-2 px-4 py-2 rounded-lg cursor-pointer transition-all ${
                role === "manager"
                  ? "bg-indigo-100 text-indigo-600 shadow-md scale-105"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
              onClick={() => setRole("manager")}
            >
              <FaUserTie /> Manager
            </div>

            {/* Reporter */}
            <div
              className={`flex items-center gap-2 px-4 py-2 rounded-lg cursor-pointer transition-all ${
                role === "reporter"
                  ? "bg-pink-100 text-pink-600 shadow-md scale-105"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
              onClick={() => setRole("reporter")}
            >
              <FaUserEdit /> Reporter
            </div>

            {/* Technician */}
            <div
              className={`flex items-center gap-2 px-4 py-2 rounded-lg cursor-pointer transition-all ${
                role === "technician"
                  ? "bg-green-100 text-green-600 shadow-md scale-105"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
              onClick={() => setRole("technician")}
            >
              <FaTools /> Technician
            </div>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 mt-4 rounded-lg text-white font-semibold flex items-center justify-center gap-2 transition-all ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700"
            }`}
          >
            {loading ? "Logging in..." : <><FaSignInAlt /> Login</>}
          </button>
        </form>

        {/* Redirect to Register */}
        <div className="text-center mt-6">
          <button
            onClick={() => navigate("/register")}
            className="text-sm text-indigo-600 hover:text-indigo-800 transition-all"
          >
            Don’t have an account?{" "}
            <span className="font-semibold">Register</span>
          </button>
        </div>
      </div>

      {/* Right Side: Illustration */}
      <div className="hidden md:flex md:w-1/2 justify-center">
        <img
          src={loginImage}
          alt="Login Illustration"
          className="w-4/5 max-w-md rounded-2xl shadow-2xl animate-fade-in"
        />
      </div>
    </div>
  );
}
