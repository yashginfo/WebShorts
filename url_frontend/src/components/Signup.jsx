import { useState } from "react";
import { useAuthNavigation } from "../utils/Navigation.js";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const { login_Navigate } = useAuthNavigation();

  const textref = useRef();
  const signref = useRef();
  const navigate = useNavigate();

  useGSAP(() => {
    gsap.from(textref.current, {
      x: -150,
      opacity: 0,
      duration: 1.5,
      ease: "power4",
      stagger: 0.04,
    });
  });

  useGSAP(() => {
    gsap.from(signref.current, {
      x: 150,
      opacity: 0,
      duration: 1.5,
      ease: "power4",
      stagger: 0.04,
    });
  });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/user/signup",
        {
          name: formData.name,
          age: parseInt(formData.age),
          email: formData.email,
          password: formData.password,
        },
        { withCredentials: true }
      );
      console.log(response.data);
      toast.success("Registration Done");
      navigate("/login");
    } catch (error) {
      console.error("Signup error:", error.response?.data || error.message);
      toast.error(error.response?.data?.message);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center px-4 sm:px-6 lg:px-8">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1760712491426-ef0e797b8c52?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-opacity-20"></div>
      </div>

      {/* Signup Form Container */}
      <div className="relative z-10 w-full max-w-sm sm:max-w-md px-4 sm:px-6">
        <div className="bg-none bg-opacity-20  rounded-2xl  p-6 sm:p-8 ">
          {/* Header */}
          <div className="text-center mb-6 sm:mb-8">
            <h1
              ref={textref}
              className="text-3xl sm:text-4xl font-bold text-white mb-2"
            >
              Create Account
            </h1>
            <p ref={signref} className="text-white text-base sm:text-lg">
              Sign up to get started
            </p>
          </div>

          {/* Signup Form */}
          <div className="space-y-5 sm:space-y-6">
            {/* Name Field */}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-semibold text-white mb-1 sm:mb-2"
              >
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-opacity-70 border border-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-800 text-white placeholder-white"
              />
            </div>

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
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-opacity-70 border border-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-800 text-white placeholder-white"
              />
            </div>

            {/* Age Field */}
            <div>
              <label
                htmlFor="age"
                className="block text-sm font-semibold text-white mb-1 sm:mb-2"
              >
                Age
              </label>
              <input
                type="number"
                id="age"
                name="age"
                value={formData.age}
                onChange={handleChange}
                placeholder="Enter your age"
                min="1"
                max="120"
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
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a password"
                className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-opacity-70 border border-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-800 text-white placeholder-white"
              />
            </div>

            {/* Terms and Conditions */}
            <div className="flex items-start">
              <input
                type="checkbox"
                id="terms"
                className="w-4 h-4 mt-1 text-purple-600 border-white rounded focus:ring-purple-800"
              />
              <label
                htmlFor="terms"
                className="ml-2 text-sm text-white font-medium"
              >
                I agree to the Terms and Conditions
              </label>
            </div>

            {/* Signup Button */}
            <button
              onClick={handleSignup}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 sm:py-3 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Sign Up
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

          {/* Login Link */}
          <div className="text-center">
            <p className="text-white font-medium">
              Already have an account?{" "}
              <button
                onClick={login_Navigate}
                className="text-purple-600 hover:text-purple-800 font-bold"
              >
                Login
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
