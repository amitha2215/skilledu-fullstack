// client/src/pages/Register.jsx
import React, { useState } from "react";
import { register } from "../utils/api"; // uses api.register
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await register(form); // returns { data }
      alert(res.data?.message || "Registered");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar hideCourses={true} />
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-pink-50 pt-24 px-6">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
          <h2 className="text-3xl font-extrabold text-indigo-700 mb-4">Create your account</h2>
          <form onSubmit={onSubmit} className="space-y-4">
            <input name="name" placeholder="Full name" value={form.name} onChange={onChange} className="w-full px-4 py-3 border rounded-lg" required />
            <input name="email" type="email" placeholder="Email" value={form.email} onChange={onChange} className="w-full px-4 py-3 border rounded-lg" required />
            <input name="password" type="password" placeholder="Password" value={form.password} onChange={onChange} className="w-full px-4 py-3 border rounded-lg" required />
            <button type="submit" disabled={loading} className="w-full bg-pink-500 text-white py-3 rounded-lg font-semibold">{loading ? "Registering..." : "Register"}</button>
          </form>
        </div>
      </div>
  
    </>
  );
}
