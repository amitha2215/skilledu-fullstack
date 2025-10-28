import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const courseData = {
  1: {
    title: "Full Stack Web Development",
    curriculum:
      "HTML, CSS, JavaScript, React, Node.js, MongoDB, Express, Deployment.",
    duration: "12 Weeks",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80",
  },
  2: {
    title: "Data Science & AI",
    curriculum:
      "Python, Pandas, NumPy, Machine Learning, Deep Learning, TensorFlow.",
    duration: "16 Weeks",
    image:
      "https://images.unsplash.com/photo-1581091215367-59ab6b3c174b?auto=format&fit=crop&w=900&q=80",
  },
  3: {
    title: "UI/UX Design Mastery",
    curriculum:
      "Design Thinking, Wireframing, Figma, Adobe XD, Prototyping, User Research.",
    duration: "10 Weeks",
    image:
      "https://images.unsplash.com/photo-1605902711622-cfb43c4437d1?auto=format&fit=crop&w=900&q=80",
  },
  4: {
    title: "Cybersecurity Fundamentals",
    curriculum:
      "Ethical Hacking, Network Security, Cryptography, Threat Detection.",
    duration: "14 Weeks",
    image:
      "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=900&q=80",
  },
  5: {
    title: "Digital Marketing & SEO",
    curriculum:
      "Social Media Marketing, SEO Optimization, Google Analytics, Branding.",
    duration: "8 Weeks",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80",
  },
};

const CourseOverview = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = courseData[id];

  if (!course) return <div className="text-center mt-20">Course not found</div>;

  return (
    <>
      <Navbar />
      <section className="py-16 bg-gradient-to-br from-pink-50 via-white to-indigo-50 min-h-screen px-6">
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-10">
          <img
            src={course.image}
            alt={course.title}
            className="w-full h-64 object-cover rounded-xl mb-6"
          />
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {course.title}
          </h2>
          <p className="text-gray-700 mb-3">
            <strong>Curriculum:</strong> {course.curriculum}
          </p>
          <p className="text-gray-700 mb-6">
            <strong>Duration:</strong> {course.duration}
          </p>
          <button
            onClick={() => navigate(`/enroll-form/${id}`)}
            className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-lg shadow-md font-semibold transition-all"
          >
            Enroll Now
          </button>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default CourseOverview;
