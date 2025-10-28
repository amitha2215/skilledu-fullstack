import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";


export default function Faq() {
  const faqs = [
    {
      question: "What is Skilledu?",
      answer:
        "Skilledu is an advanced online learning platform offering high-quality, expert-led courses in technology, business, and design to help learners grow professionally.",
    },
    {
      question: "How do I enroll in a course?",
      answer:
        "Simply visit the Courses section, pick the one that fits your goals, and click 'Enroll Now'. You’ll be guided through a quick registration process.",
    },
    {
      question: "Are the courses self-paced?",
      answer:
        "Yes, all courses on Skilledu are fully self-paced, giving you the freedom to learn at your convenience.",
    },
    {
      question: "Do I get a certificate after completion?",
      answer:
        "Yes! After completing a course successfully, you’ll receive a verified certificate that can be shared on LinkedIn or your resume.",
    },
    {
      question: "Can I access courses on mobile?",
      answer:
        "Absolutely! Skilledu is mobile-friendly, so you can learn on the go anytime, anywhere.",
    },
    {
      question: "Is there a refund policy?",
      answer:
        "Yes, we have a 7-day refund policy for most paid courses. You can request a refund from your dashboard.",
    },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
     
      <main className="bg-gradient-to-br from-indigo-50 via-white to-pink-50 min-h-screen py-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
            Frequently Asked <span className="text-pink-500">Questions</span>
          </h1>
          <p className="text-gray-700 text-lg max-w-2xl mx-auto">
            Find answers to the most common questions about Skilledu’s courses,
            features, and learning experience.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className="mb-4 bg-white rounded-xl shadow-md border border-pink-100 overflow-hidden hover:shadow-lg transition-all"
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full text-left p-5 focus:outline-none flex justify-between items-center"
              >
                <span className="text-lg font-semibold text-gray-800">
                  {faq.question}
                </span>
                <motion.span
                  animate={{ rotate: openIndex === index ? 45 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-pink-500 text-2xl font-bold"
                >
                  +
                </motion.span>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="px-5 pb-5 text-gray-600 leading-relaxed"
                  >
                    {faq.answer}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </main>

    </>
  );
}
