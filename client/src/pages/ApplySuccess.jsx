import React from "react";

export default function ApplySuccess() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-24">
      <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
        <h1 className="text-3xl font-bold text-green-600 mb-4">✅ Successfully Applied!</h1>
        <p className="text-gray-700">We will contact you with further updates.</p>
      </div>
    </div>
  );
}
