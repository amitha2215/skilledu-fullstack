import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

export default function EnrollmentSuccess() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50 flex flex-col items-center justify-center text-center px-6">
        <div className="bg-white shadow-lg rounded-2xl p-10 max-w-md w-full">
          <h1 className="text-4xl font-bold text-green-600 mb-4">
            🎉 Enrollment Successful!
          </h1>
          <p className="text-gray-700 text-lg mb-6">
            You have successfully enrolled in the course. Get ready to start learning
            with Skill<span className="text-pink-500 font-semibold">Edu</span> 🚀
          </p>

          <button
            onClick={() => navigate("/dashboard")}
            className="bg-pink-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-pink-600 transition-all"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
      <Footer />
    </>
  );
}
