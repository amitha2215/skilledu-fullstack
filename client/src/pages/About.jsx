import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { motion } from 'framer-motion'

export default function About() {
  return (
    <>
      <main className="max-w-5xl mx-auto px-6 py-16 text-gray-800">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-extrabold mb-6 text-center text-gray-900"
        >
          About <span className="text-pink-500">Skilledu</span>
        </motion.h1>

        <p className="text-lg leading-relaxed text-gray-700 mb-6">
          Skilledu is a next-generation e-learning platform built for the modern learner. 
          Our mission is to make **quality education accessible, interactive, and career-oriented**. 
          Whether you’re a student exploring new interests or a professional upgrading your skills — 
          Skilledu empowers you to learn from top experts, hands-on projects, and personalized mentorship.
        </p>

        <p className="text-lg leading-relaxed text-gray-700 mb-6">
          We believe learning should not just be about theory — it should be practical, engaging, and 
          directly connected to real-world applications. With interactive tools, live sessions, 
          and career guidance, Skilledu is helping over 50,000 learners achieve their goals every day.
        </p>

        <div className="bg-gradient-to-r from-pink-100 via-white to-indigo-50 p-8 rounded-2xl shadow-md mt-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h2>
          <p className="text-gray-700 leading-relaxed">
            To bridge the gap between traditional education and the evolving skill demands of 
            global industries — fostering a generation that’s confident, innovative, and job-ready.
          </p>
        </div>

        <div className="bg-gradient-to-r from-indigo-100 via-white to-pink-100 p-8 rounded-2xl shadow-md mt-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Why Choose Skilledu?</h2>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>Expert instructors from top companies and universities</li>
            <li>Interactive projects and hands-on challenges</li>
            <li>Personalized learning paths & AI-powered recommendations</li>
            <li>Globally recognized certificates and career support</li>
          </ul>
        </div>
      </main>

    </>
  )
}
