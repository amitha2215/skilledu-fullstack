// client/src/pages/Profile.jsx
import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { getMyApplications, updateMyProfile } from "../utils/api";
import axios from "axios";

export default function Profile() {
  const token = localStorage.getItem("token");
  const localUser = JSON.parse(localStorage.getItem("user") || "{}");
  const [user, setUser] = useState({ name: localUser.name || "", email: localUser.email || "" });
  const [apps, setApps] = useState([]);

  useEffect(() => {
    (async () => {
      if (!token) return;
      try {
        const res = await getMyApplications(token);
        setApps(res);
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      // use a direct axios call to /api/auth/update or /api/auth/profile if defined.
      await axios.patch("http://localhost:5000/api/auth/update", user, { headers: { Authorization: `Bearer ${token}` } });
      alert("Profile updated");
      localStorage.setItem("user", JSON.stringify({ ...JSON.parse(localStorage.getItem("user") || "{}"), name: user.name }));
    } catch (err) {
      alert(err.response?.data?.message || "Update failed");
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50 py-20 px-6">
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold mb-4">Profile</h2>
          <form onSubmit={handleUpdate} className="mb-6 space-y-3">
            <input value={user.name} onChange={(e) => setUser({ ...user, name: e.target.value })} className="w-full p-3 border rounded" />
            <input value={user.email} readOnly className="w-full p-3 border rounded bg-gray-50" />
            <button className="bg-pink-500 text-white px-4 py-2 rounded">Update</button>
          </form>

          <h3 className="text-xl font-bold mb-3">Your Applications</h3>
          <div className="space-y-3">
            {apps.length === 0 ? <p>No applications yet.</p> : apps.map(a => (
              <div key={a._id} className="p-4 border rounded-lg">
                <strong>{a.internshipName}</strong>
                <div className="text-sm text-gray-600 mt-1">Applied at: {new Date(a.appliedAt || a.createdAt).toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
 
    </>
  );
}
