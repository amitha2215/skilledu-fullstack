import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

const heroContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.3 } },
};

const heroItem = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { ease: "easeOut", duration: 0.8 } },
};

export default function Home() {
  return (
    <>


      {/* HERO SECTION */}
      <div className="relative overflow-hidden min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-indigo-50 via-white to-pink-50 px-6 pt-24">
        {/* Floating Background Blobs */}
        <motion.div
          className="absolute top-10 left-10 w-72 h-72 rounded-full bg-pink-300 opacity-30 filter blur-3xl animate-blob"
          aria-hidden="true"
        />
        <motion.div
          className="absolute top-20 right-10 w-72 h-72 rounded-full bg-indigo-300 opacity-30 filter blur-3xl animate-blob animation-delay-2000"
          aria-hidden="true"
        />
        <motion.div
          className="absolute bottom-20 left-1/3 w-72 h-72 rounded-full bg-purple-300 opacity-30 filter blur-3xl animate-blob animation-delay-4000"
          aria-hidden="true"
        />

        {/* HERO CONTENT */}
        <motion.div
          variants={heroContainer}
          initial="hidden"
          animate="visible"
          className="z-10 flex flex-col md:flex-row items-center justify-between max-w-6xl w-full"
        >
          {/* TEXT SECTION */}
          <motion.div
            variants={heroItem}
            className="text-center md:text-left max-w-2xl space-y-6"
          >
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-gray-900">
              Unlock Your{" "}
              <span className="text-pink-500 font-serif tracking-wide">
                Potential
              </span>{" "}
              With{" "}
              <span className="text-indigo-700 font-serif italic drop-shadow-md">
                SkillEdu
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-700 max-w-xl mx-auto md:mx-0">
              Empower your future through modern learning — explore expert-led
              courses built to elevate your career with real-world skills.
            </p>

            <motion.a
              href="/courses"
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center bg-pink-500 hover:bg-pink-600 text-white font-semibold px-8 py-4 rounded-lg shadow-lg transition-all"
            >
              Explore Courses <FaArrowRight className="ml-3" />
            </motion.a>
          </motion.div>

          {/* HERO IMAGE */}
          <motion.div
            variants={heroItem}
            className="mt-10 md:mt-0 md:ml-12 flex justify-center"
          >
            <img
              src="https://skilledu.in/assets/img/skilleduAI/new.png"
              alt="Students learning together with laptops"
              className="w-[450px] h-[450px] object-cover rounded-2xl shadow-lg"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* INSTRUCTORS SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-6 tracking-tight font-serif">
            Meet Our Instructors
          </h2>
          <p className="text-gray-600 mb-10 max-w-2xl mx-auto text-lg leading-relaxed">
            Learn from experts who’ve worked at top global companies and are
            passionate about sharing their real-world experience.
          </p>

          {/* Instructor Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-6 md:px-0 mb-10">
            {[
              {
                name: "Dr. Aisha Khan",
                title: "Data Science Lead",
                desc: "10+ years in AI research and data modeling, with projects across healthcare and finance.",
              },
              {
                name: "James Carter",
                title: "Full Stack Developer",
                desc: "Google-certified engineer specializing in scalable web apps and microservices.",
              },
              {
                name: "Sophia Lee",
                title: "UX/UI Design Expert",
                desc: "Award-winning designer focused on crafting delightful, accessible user experiences.",
              },
            ].map((instructor, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-indigo-100 to-pink-100 p-6 rounded-2xl shadow-md hover:shadow-xl transition-all text-center"
              >
                <div className="w-20 h-20 mx-auto bg-gradient-to-r from-pink-500 to-indigo-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mb-4">
                  {instructor.name.charAt(0)}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-1 font-serif">
                  {instructor.name}
                </h3>
                <p className="text-gray-600 text-sm mb-2 font-medium">
                  {instructor.title}
                </p>
                <p className="text-gray-500 text-sm mb-4">{instructor.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.a
            href="/instructors"
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-4 rounded-lg shadow-lg transition-all"
          >
            Meet Our Instructors <FaArrowRight className="ml-3" />
          </motion.a>
        </div>
      </section>

      {/* TRUSTED BY SECTION */}
     <section className="w-full bg-gray-50 py-16 text-center">
  <div className="max-w-7xl mx-auto px-6">
    <h3 className="text-2xl font-semibold text-gray-700 mb-10">
      Trusted by <span className="text-pink-600 font-bold">50K+ Learners</span> and Global Leaders
    </h3>

    <div className="flex flex-wrap justify-center items-center gap-10">
      <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" className="h-10" alt="Amazon" />
      <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" className="h-8" alt="Google" />
      <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" className="h-10" alt="Microsoft" />
      <img src="https://upload.wikimedia.org/wikipedia/commons/b/bb/Tesla_T_symbol.svg" className="h-10" alt="Tesla" />
    </div>
  </div>
</section>

    </>
  );
}
