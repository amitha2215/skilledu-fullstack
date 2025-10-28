import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function EnrollForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Define all course data (for course name lookup)
  const courses = [
    { id: 1, title: "Full Stack Web Development" },
    { id: 2, title: "UI/UX Design Fundamentals" },
    { id: 3, title: "Artificial Intelligence" },
    { id: 4, title: "Data Science & Analytics" },
    { id: 5, title: "Cloud Computing Essentials" },
  ];

  const selectedCourse = courses.find(
    (course) => course.id.toString() === id
  ) || { title: "Selected Course" };

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/success");
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-indigo-50 via-white to-pink-50 px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-2xl shadow-xl max-w-lg w-full p-8 text-center"
        >
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
            Enroll in{" "}
            <span className="text-pink-600 font-serif italic">
              {selectedCourse.title}
            </span>
          </h1>
          <p className="text-gray-600 mb-8 text-lg">
            Please fill in your details to complete your enrollment.
          </p>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 text-left"
          >
            <div>
              <label className="block text-gray-700 font-semibold mb-1">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-1">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-400 outline-none"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              type="submit"
              className="w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold py-3 rounded-lg shadow-md transition-all"
            >
              Submit Enrollment
            </motion.button>
          </form>
        </motion.div>
      </div>
      <Footer />
    </>
  );
}
