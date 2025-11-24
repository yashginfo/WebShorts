import React from "react";
import { useAuthNavigation } from "../utils/Navigation.js";
import { useNavigate } from "react-router-dom";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useLocation } from "react-router-dom";
import toast from "react-hot-toast";

function Navbar() {
  const navigate = useNavigate();
  const allref = useRef();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const mynavigate = ()=>{
    toast.success("Welcome To WebShorts")
    navigate('/')
  }

  useGSAP(() => {
    gsap.from(allref.current, {
      x: -150,
      opacity: 0,
      duration: 1.5,
      ease: "power4",
      stagger: 0.04,
    });
  });

  const { login_Navigate, Signup_Navigate} =
    useAuthNavigation();

  return (
    <nav
      ref={allref}
      className="px-4 sm:px-6 py-4 bg-transparent fixed top-0 left-0 w-full z-50"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Brand */}
        <div
          className="text-white text-3xl font-bold transition-transform duration-300 hover:-translate-y-1 cursor-pointer"
          onClick={mynavigate}
        >
          WebShorts
        </div>

        {/* Nav Items */}
        <div className="hidden sm:flex gap-6">
          <button
            onClick={login_Navigate}
            className={`text-lg font-bold transition-transform duration-300 hover:-translate-y-1 
          ${isActive("/login") ? "text-red-500" : "text-white"}`}
          >
            Login
          </button>
          <button
            onClick={Signup_Navigate}
            className={`text-lg font-bold transition-transform duration-300 hover:-translate-y-1 
          ${isActive("/signup") ? "text-red-500" : "text-white"}`}
          >
            Signup
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="sm:hidden text-white text-3xl cursor-pointer">☰</div>
      </div>
    </nav>
  );
}

export default Navbar;
