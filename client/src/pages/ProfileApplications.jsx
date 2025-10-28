// client/src/pages/ProfileApplications.jsx
import React, { useEffect, useState } from "react";
import { getMyApplications, updateProfile } from "../utils/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ProfileApplications() {
  const [user, setUser] = useState({ name: "", email: "" });
  const [apps, setApps] = useState([]);

  useEffect(() => {
    const localUser = JSON.parse(localStorage.getItem("user") || "null");
    if (localUser) setUser({ name: localUser.name || "", email: localUser.email || "" });
    loadApps();
  }, []);

  const loadApps = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;
      const data = await getMyApplications(token);
      setApps(data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const res = await updateProfile({ name: user.name }, token);
      // update localStorage
      const localUser = JSON.parse(localStorage.getItem("user") || "{}");
      const updated = { ...localUser, name: user.name };
      localStorage.setItem("user", JSON.stringify(updated));
      alert("Profile updated");
    } catch (err) {
      console.error(err);
      alert("Update failed");
    }
  };

  return (
    <>
      <Navbar />
      <div className="pt-28 min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50 pb-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-white rounded-2xl p-8 shadow">
            <h2 className="text-2xl font-bold mb-4">Profile</h2>
            <form onSubmit={handleUpdate} className="space-y-3 mb-6">
              <input value={user.name} onChange={(e)=> setUser({...user, name: e.target.value})}
                     className="w-full p-3 border rounded" />
              <input value={user.email} readOnly className="w-full p-3 border rounded bg-gray-50" />
              <button className="px-5 py-3 bg-indigo-600 text-white rounded">Update</button>
            </form>

            <h3 className="text-xl font-bold mb-3">Your Applications</h3>
            <div className="space-y-3">
              {apps.length === 0 ? <p>No applications yet.</p> : apps.map(a => (
                <div key={a._id} className="p-4 border rounded-lg">
                  <strong>{a.internshipName}</strong>
                  <div className="text-sm text-gray-600">Applied at: {new Date(a.appliedAt).toLocaleString()}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
 
    </>
  );
}
