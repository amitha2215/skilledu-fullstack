import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ResetSuccess() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-indigo-50 via-white to-pink-50 px-6">
        <div className="bg-white shadow-lg rounded-2xl p-10 text-center max-w-md">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            ✅ Password Reset Link Sent
          </h2>
          <p className="text-gray-600 mb-6">
            A password reset link has been “sent successfully.”  
            (No actual email required in this demo.)
          </p>
          <Link
            to="/login"
            className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-lg shadow-md transition-all font-medium"
          >
            Back to Login
          </Link>
        </div>
      </div>
      <Footer />
    </>
  );
}