// client/src/pages/Login.jsx
import React, { useState } from "react";
import { login } from "../utils/api";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await login(form); // returns token + user
      const data = res.data;
      // store token and user
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      // go to dashboard
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-pink-50 pt-24 px-6">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
          <h2 className="text-3xl font-extrabold text-indigo-700 mb-4">Welcome back</h2>
          <form onSubmit={onSubmit} className="space-y-4">
            <input name="email" type="email" placeholder="Email" value={form.email} onChange={onChange} className="w-full px-4 py-3 border rounded-lg" required />
            <input name="password" type="password" placeholder="Password" value={form.password} onChange={onChange} className="w-full px-4 py-3 border rounded-lg" required />
            <button type="submit" disabled={loading} className="w-full bg-pink-500 text-white py-3 rounded-lg font-semibold">{loading ? "Logging in..." : "Login"}</button>
          </form>
        </div>
      </div>
   
    </>
  );
}
