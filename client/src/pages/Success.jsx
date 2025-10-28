import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FaCheckCircle } from "react-icons/fa";

export default function Success() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50 flex flex-col items-center justify-center px-6 text-center">
        <FaCheckCircle className="text-green-500 text-7xl mb-6" />
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 font-serif">
          Successfully logined
        </h1>
        <p className="text-lg text-gray-700 max-w-xl mb-8">
          Congratulations! You’ve successfully logined into your account at{" "}
          <span className="text-pink-500 font-semibold">SkillEdu</span>.  
          Your journey towards mastering new skills starts now!
        </p>

        <a
          href="/dashboard"
          className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-3 rounded-lg font-semibold shadow-lg transition-all"
        >
          Go to Dashboard
        </a>
      </div>
      <Footer />
    </>
  );
}
