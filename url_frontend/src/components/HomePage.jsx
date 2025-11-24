import React from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { useRef } from "react";
import { useAuthNavigation } from "../utils/Navigation.js";
import toast from "react-hot-toast";

function HomePage() {
  const smallword = useRef();
  const wordref = useRef();

  const { login_Navigate } = useAuthNavigation();

  useGSAP(() => {
    gsap.from(wordref.current, {
      x: 150,
      opacity: 0,
      duration: 1.5,
      ease: "power4",
      stagger: 0.04,
    });
  });

  useGSAP(() => {
    gsap.from(smallword.current, {
      y: 150,
      opacity: 0,
      duration: 1.5,
      ease: "power4",
      stagger: 0.04,
    });
  });

  return (
    <div className="min-h-screen relative">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-black/70 bg-center bg-cover bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1487017159836-4e23ece2e4cf?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
        }}
      ></div>

      {/* Content Wrapper */}
      <div className="relative z-10">
        {/* NAVBAR */}

        {/* HERO SECTION */}
        <div className="flex items-center justify-center min-h-[80vh] px-4">
          <div className="text-center mt-40">
            <h1
              ref={wordref}
              className="text-4xl sm:text-6xl md:text-7xl font-bold text-white mb-6 tracking-tight drop-shadow-2xl"
            >
              Welcome To WebShorts
            </h1>

            <p
              ref={smallword}
              className="text-xl sm:text-2xl md:text-3xl text-gray-100 font-light drop-shadow-lg"
            >
              Generate Your Own Web Name
            </p>

            <button
              onClick={login_Navigate}
              className="mt-6 px-8 py-3 bg-red-600 hover:bg-red-700 text-white text-lg sm:text-xl font-semibold rounded-lg shadow-2xl transition-transform duration-300 hover:scale-105"
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
