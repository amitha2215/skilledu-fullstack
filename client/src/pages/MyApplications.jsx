// client/src/pages/MyApplications.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function MyApplications() {
  const [applied, setApplied] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const res = await axios.get("http://localhost:5000/api/internships/applied", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setApplied(res.data || []);
      } catch (err) {
        console.error("Failed to load applications:", err?.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <h2 className="text-3xl font-extrabold text-indigo-700 mb-6">Your Applications</h2>

      {applied.length === 0 ? (
        <p className="text-gray-600">You haven't applied to any internships yet.</p>
      ) : (
        <div className="space-y-4">
          {applied.map((a) => (
            <div key={a._id} className="bg-white p-4 rounded-lg shadow">
              <p><strong>Internship:</strong> {a.internshipName}</p>
              <p><strong>Applied at:</strong> {new Date(a.appliedAt).toLocaleString()}</p>
              <p className="text-sm text-gray-500"><strong>Email:</strong> {a.userEmail}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
