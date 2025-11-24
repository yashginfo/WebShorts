import React from "react";
import { useState } from "react";
import { useAuthNavigation } from "../utils/Navigation.js";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";


function Login() {
  const animeref = useRef();
  const loginref = useRef();
  const navigate = useNavigate();

  useGSAP(() => {
    gsap.from(loginref.current, {
      x: -150,
      opacity: 0,
      duration: 1.5,
      ease: "power4",
      stagger: 0.04,
    });
  });

  useGSAP(() => {
    gsap.from(animeref.current, {
      x: 150,
      opacity: 0,
      duration: 1.5,
      ease: "power4",
      stagger: 0.04,
    });
  });

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { Signup_Navigate } = useAuthNavigation();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/user/login",
        { email, password },
        { withCredentials: true }
      );

      if (!response.data.token) {
        toast.error(response.data.message || "Login failed!");
        navigate("/login");
        return;
      }

      // Only navigate if login success
      navigate("/render");
      toast.success('You are Logged In ')
    } catch (error) {
      console.error("Login error:", error.response?.data || error.message);
      toast.error(error.response?.data?.message || "Login failed!");
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center px-4 sm:px-6 lg:px-8">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1566923121432-10c888f55bd0?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-opacity-20"></div>
      </div>

      {/* Login Form Container */}
      <div className="relative z-10 w-full max-w-sm sm:max-w-md px-4 sm:px-6">
        <div className="bg-none bg-opacity-20 backdrop-blur-md rounded-2xl shadow-2xl p-6 sm:p-8 border border-white border-opacity-20">
          {/* Header */}
          <div className="text-center mb-6 sm:mb-8">
            <h1
              ref={animeref}
              className="text-3xl sm:text-4xl font-bold text-white mb-2"
            >
              Welcome Back
            </h1>
            <p ref={loginref} className="text-white text-base sm:text-lg">
              Login to your account
            </p>
          </div>

          {/* Login Form */}
          <div className="space-y-5 sm:space-y-6">
            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-white mb-1 sm:mb-2"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-opacity-70 border border-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-800 text-white placeholder-white"
              />
            </div>

            {/* Password Field */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-semibold text-white mb-1 sm:mb-2"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-opacity-70 border border-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-800 text-white placeholder-white"
              />
            </div>

            {/* Remember Me + Forgot Password */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="remember"
                  className="w-4 h-4 text-purple-600 border-white rounded focus:ring-purple-800"
                />
                <label
                  htmlFor="remember"
                  className="ml-2 text-sm text-white font-medium"
                >
                  Remember me
                </label>
              </div>
              <button className="text-sm text-purple-600 hover:text-purple-800 font-semibold">
                Forgot Password?
              </button>
            </div>

            {/* Login Button */}
            <button
              onClick={handleLogin}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 sm:py-3 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Login
            </button>
          </div>

          {/* Divider */}
          <div className="mt-6 mb-6 flex items-center">
            <div className="flex-1 border-t border-white"></div>
            <span className="px-3 sm:px-4 text-sm text-white font-medium">
              OR
            </span>
            <div className="flex-1 border-t border-white"></div>
          </div>

          {/* Signup Link */}
          <div className="text-center">
            <p className="text-white font-medium">
              Don't have an account?{" "}
              <button
                onClick={Signup_Navigate}
                className="text-purple-600 hover:text-purple-800 font-bold"
              >
                Sign Up
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
