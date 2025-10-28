import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
     
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50 flex items-center justify-center px-6">
        <div className="bg-white p-10 rounded-2xl shadow-2xl max-w-md w-full text-center border border-gray-100">
          {!submitted ? (
            <>
              <h2 className="text-4xl font-extrabold text-indigo-700 mb-4 font-serif tracking-wide">
                Forgot Password?
              </h2>
              <p className="text-gray-600 mb-8">
                Don’t worry! Enter your registered email, and we’ll send you a reset link.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <input
                  type="email"
                  placeholder="Enter your registered email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-400 outline-none"
                />

                <button
                  type="submit"
                  className="w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold py-3 rounded-lg shadow-lg transition-all"
                >
                  Send Reset Link
                </button>
              </form>
            </>
          ) : (
            <>
              <h2 className="text-3xl font-extrabold text-green-600 mb-4 font-serif">
                Check Your Email 📩
              </h2>
              <p className="text-gray-700 mb-6">
                If an account exists with <strong>{email}</strong>,  
                you’ll receive a password reset link shortly.
              </p>

              <a
                href="/login"
                className="text-pink-500 font-semibold hover:underline"
              >
                Back to Login
              </a>
            </>
          )}
        </div>
      </div>
    
    </>
  );
}
