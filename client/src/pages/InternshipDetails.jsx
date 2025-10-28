// client/src/pages/InternshipDetails.jsx
import React, { useEffect, useState } from "react";
import { getInternshipById, applyToInternship } from "../utils/api";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function InternshipDetails() {
  const { id } = useParams();
  const [internship, setInternship] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        const data = await getInternshipById(id);
        setInternship(data);
      } catch (err) {
        console.error(err);
      }
    })();
  }, [id]);

  const handleApply = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login");
      navigate("/login");
      return;
    }
    try {
      await applyToInternship(id, token);
      alert("Applied successfully");
      navigate("/profile");
    } catch (err) {
      alert(err?.response?.data?.message || "Could not apply");
    }
  };

  if (!internship) return null;
  return (
    <>
      <Navbar />
      <div className="pt-28 max-w-4xl mx-auto px-6 pb-16">
        <h1 className="text-3xl font-bold mb-4">{internship.title}</h1>
        <p className="text-gray-700 mb-3">{internship.company} • {internship.location}</p>
        <p className="mb-6">{internship.description}</p>

        <div className="flex gap-3">
          <a href={internship.applyLink} target="_blank" rel="noreferrer"
             className="px-6 py-3 bg-indigo-600 text-white rounded-lg">Open Now</a>

          <button onClick={handleApply} className="px-6 py-3 bg-pink-600 text-white rounded-lg">Apply Now</button>
        </div>
      </div>
 
    </>
  );
}
