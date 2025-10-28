import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { motion } from 'framer-motion'

export default function Contact() {
  return (
    <>
 
      <main className="max-w-5xl mx-auto px-6 py-16 text-gray-800">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-extrabold mb-8 text-center text-gray-900"
        >
          Get in Touch with <span className="text-pink-500">Skilledu</span>
        </motion.h1>

        <p className="text-center text-lg text-gray-600 mb-10">
          We’re always here to assist — whether you have questions about courses, partnerships, 
          or feedback. Reach out and let’s connect!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Left Section */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Contact Information</h2>
              <p className="text-gray-700"><strong>Email:</strong> support@skilledu.com</p>
              <p className="text-gray-700"><strong>Phone:</strong> +1 (555) 987-6543</p>
              <p className="text-gray-700">
                <strong>Address:</strong> 221B Skilledu Street, LearnHub City, EduState
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Business Hours</h2>
              <p className="text-gray-700">Mon - Fri: 9:00 AM - 6:00 PM</p>
              <p className="text-gray-700">Sat: 10:00 AM - 4:00 PM</p>
              <p className="text-gray-700">Sun: Closed</p>
            </div>
          </div>

          {/* Right Section - Contact Form */}
          <form className="bg-gradient-to-br from-white to-pink-50 p-8 rounded-2xl shadow-lg space-y-4">
            <div>
              <label className="block font-semibold text-gray-700 mb-1">Full Name</label>
              <input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-pink-400 outline-none" required />
            </div>
            <div>
              <label className="block font-semibold text-gray-700 mb-1">Email</label>
              <input type="email" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-pink-400 outline-none" required />
            </div>
            <div>
              <label className="block font-semibold text-gray-700 mb-1">Message</label>
              <textarea rows="4" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-pink-400 outline-none" required />
            </div>
            <button type="submit" className="w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold py-2 rounded-lg transition-transform transform hover:scale-105">
              Send Message
            </button>
          </form>
        </div>
      </main>

    </>
  )
}
