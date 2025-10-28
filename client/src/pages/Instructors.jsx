import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion } from "framer-motion";

export default function Instructors() {
  const instructors = [
    {
      name: "Dr. Aisha Khan",
      title: "Data Science Lead",
      desc: "10+ years in AI research and data modeling, guiding learners through hands-on data projects and analytics workflows.",
    },
    {
      name: "James Carter",
      title: "Full Stack Developer",
      desc: "Google-certified engineer building scalable systems and cloud-based applications, passionate about teaching modern web stacks.",
    },
    {
      name: "Sophia Lee",
      title: "UX/UI Design Expert",
      desc: "Award-winning designer who specializes in creating seamless user experiences and visually stunning product designs.",
    },
    {
      name: "Rahul Mehta",
      title: "AI & ML Mentor",
      desc: "Developed cutting-edge AI models at Tesla — now mentoring students to bring machine intelligence into real-world use.",
    },
    {
      name: "Elena Rodriguez",
      title: "Digital Marketing Strategist",
      desc: "Global marketing consultant with experience running multi-channel digital campaigns for Fortune 500 brands.",
    },
    {
      name: "Michael Brown",
      title: "Cybersecurity Specialist",
      desc: "Ex-Microsoft engineer helping learners understand data privacy, encryption, and modern threat defense systems.",
    },
  ];

  return (
    <>

      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50 py-20 px-6">
        <div className="max-w-7xl mx-auto text-center mb-12">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
            Meet Our Instructors
          </h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Learn from professionals who have worked at top global companies
            and are passionate about mentoring future innovators.
          </p>
        </div>

        {/* Instructor Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {instructors.map((instructor, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all text-center border border-gray-100"
            >
              <h3 className="text-xl font-bold text-gray-800 mb-1">
                {instructor.name}
              </h3>
              <p className="text-pink-600 text-sm font-medium mb-2">
                {instructor.title}
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                {instructor.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

    </>
  );
}
