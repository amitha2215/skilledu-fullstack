import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Courses() {
  const courses = [
    {
      id: 1,
      title: "Full Stack Web Development",
      description:
        "Master front-end and back-end technologies like React, Node.js, and MongoDB to build complete modern web apps.",
      duration: "6 Months",
      link: "https://www.geeksforgeeks.org/websites-apps/fullstack-web-development/", // ✅ FSD link (Coursera official)
    },
    {
      id: 2,
      title: "Data Science & Machine Learning",
      description:
        "Learn Python, data visualization, and ML algorithms to turn data into insights and intelligence.",
      duration: "8 Months",
      link: "https://www.coursera.org/specializations/machine-learning-introduction",
    },
    {
      id: 3,
      title: "UI/UX Design Essentials",
      description:
        "Design intuitive, beautiful, and user-focused digital products with hands-on projects and Figma training.",
      duration: "4 Months",
      link: "https://www.coursera.org/specializations/ui-ux-design",
    },
    {
      id: 4,
      title: "Artificial Intelligence Fundamentals",
      description:
        "Build smart systems using neural networks, deep learning, and AI frameworks used in industry.",
      duration: "7 Months",
      link: "https://www.edx.org/learn/artificial-intelligence",
    },
    {
      id: 5,
      title: "Digital Marketing Mastery",
      description:
        "Learn SEO, content strategy, and social media marketing to grow brands and businesses online.",
      duration: "3 Months",
      link: "https://www.coursera.org/specializations/digital-marketing",
    },
  ];

  const handleOpenCourse = (link) => {
    if (link) {
      window.open(link, "_blank");
    } else {
      alert("Course link not available yet!");
    }
  };

  return (
    <>
    
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50 py-20 px-6">
        <div className="max-w-7xl mx-auto text-center mb-12">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
            Explore Our Courses
          </h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Advance your career and learn from industry experts through
            practical, real-world projects and hands-on mentoring.
          </p>
        </div>

        {/* ✅ Course Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all text-left border border-gray-100"
            >
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                {course.title}
              </h3>
              <p className="text-gray-600 mb-4">{course.description}</p>
              <p className="text-sm text-gray-500 mb-6">
                <strong>Duration:</strong> {course.duration}
              </p>

              <button
                onClick={() => handleOpenCourse(course.link)}
                className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-lg shadow-md font-medium transition-all"
              >
                OPEN NOW
              </button>
            </div>
          ))}
        </div>
      </div>

    </>
  );
}
