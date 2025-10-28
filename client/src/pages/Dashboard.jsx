// client/src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Dashboard() {
  const navigate = useNavigate();
  const [name, setName] = useState("");

  useEffect(() => {
    try {
      const u = JSON.parse(localStorage.getItem("user") || "null");
      if (u && u.name) setName(u.name.toUpperCase());
    } catch {}
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <>
      <Navbar />
      <div className="pt-28 pb-20 bg-gradient-to-br from-indigo-50 via-white to-pink-50 min-h-screen">
        <div className="max-w-6xl mx-auto text-center px-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-700 mb-3">
            Welcome{ name ? `, ${name}` : ""} 🎯
          </h1>
          <p className="text-gray-600 mb-8">Explore & apply internships to grow your skills 🚀</p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button onClick={() => navigate("/courses")}
              className="px-8 py-4 rounded-2xl shadow-lg bg-indigo-600 text-white hover:scale-105 transition transform">
              Courses
            </button>

            <button onClick={() => navigate("/internships")}
              className="px-8 py-4 rounded-2xl shadow-lg bg-purple-600 text-white hover:scale-105 transition transform">
              Internships
            </button>

            <button onClick={() => navigate("/profile")}
              className="px-8 py-4 rounded-2xl shadow-lg bg-green-600 text-white hover:scale-105 transition transform">
              Profile & Applications
            </button>

            <button onClick={logout}
              className="px-8 py-4 rounded-2xl shadow-lg bg-red-500 text-white hover:scale-105 transition transform">
              Logout
            </button>
          </div>
        </div>
      </div>
     
    </>
  );
}
