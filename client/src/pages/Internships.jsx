// client/src/pages/Internships.jsx
import React, { useEffect, useState } from "react";
import { getInternships, applyToInternship } from "../utils/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Internships() {
  const [internships, setInternships] = useState([]);
  const [appliedIds, setAppliedIds] = useState([]); // local UX; also fetch from backend when profile opens

  useEffect(() => {
    (async () => {
      try {
        const data = await getInternships();
        setInternships(data);
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  const handleApply = async (id) => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login to apply");
      return;
    }
    if (appliedIds.includes(id)) {
      alert("You already applied to this internship");
      return;
    }
    try {
      await applyToInternship(id, token);
      setAppliedIds(prev => [...prev, id]);
      alert("Applied successfully");
    } catch (err) {
      // if backend returns already applied
      const msg = err?.response?.data?.message || "Apply failed";
      alert(msg);
    }
  };

  return (
    <>
      <Navbar />
      <div className="pt-28 max-w-6xl mx-auto px-6 pb-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Latest Internships 🚀</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {internships.map((it) => (
            <div key={it.id} className="bg-white p-6 rounded-2xl shadow-md border">
              <h3 className="text-xl font-semibold mb-1">{it.title}</h3>
              <p className="text-sm text-gray-600">{it.company} • {it.location}</p>
              <p className="mt-3 text-gray-700">{it.duration} • {it.pay}</p>

              <div className="mt-6 flex gap-3">
                <a href={it.applyLink}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-lg bg-blue-600 text-white inline-block shadow">
                  Open Now
                </a>

                <button onClick={() => handleApply(it.id)}
                  className={`px-4 py-2 rounded-lg text-white inline-block ${appliedIds.includes(it.id) ? "bg-gray-400 cursor-not-allowed" : "bg-pink-600 hover:bg-pink-700"}`}
                  disabled={appliedIds.includes(it.id)}>
                  {appliedIds.includes(it.id) ? "Applied ✅" : "Apply Now"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    
    </>
  );
}
