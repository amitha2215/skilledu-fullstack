import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Faq from "./pages/Faq";
import Courses from "./pages/Courses";
import CourseOverview from "./pages/CourseOverview";
import Instructors from "./pages/Instructors";
import EnrollForm from "./pages/EnrollForm";
import EnrollmentSuccess from "./pages/EnrollmentSuccess";
import Internships from "./pages/Internships";
import InternshipDetails from "./pages/InternshipDetails";
import ApplySuccess from "./pages/ApplySuccess";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import Dashboard from "./pages/Dashboard";
import ProfileApplications from "./pages/ProfileApplications";

export default function App() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/course/:id" element={<CourseOverview />} />
          <Route path="/instructors" element={<Instructors />} />
          <Route path="/enroll/:id" element={<EnrollForm />} />
          <Route path="/enroll-success" element={<EnrollmentSuccess />} />
          <Route path="/internships" element={<Internships />} />
          <Route path="/internship/:id" element={<InternshipDetails />} />
          <Route path="/apply-success" element={<ApplySuccess />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<ProfileApplications />} />
        </Routes>
      </div>
      <Footer />
    </>
  );
}
