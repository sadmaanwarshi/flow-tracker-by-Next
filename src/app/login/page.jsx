"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast"; // 👈 1. Import toast
import { useAuth } from "../AuthContex/page"; // Cleaned up path

export default function Login() {
  const { login } = useAuth();
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  // 👈 Removed the error state completely!
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const user = await login(form.email.trim(), form.password);

      // Show a nice welcome message!
      toast.success(`Welcome back, ${user.name}!`);

      if (user.is_setup_completed) {
        router.push("/dashboard");
      } else {
        router.push("/setup");
      }
    } catch (err) {
      // 👇 Extract the exact message sent by your Node.js backend
      const errorMessage = err.response?.data?.message || "Something went wrong. Please try again.";
      
      // 👇 Fire the red error toast
      toast.error(errorMessage, { duration: 4000 });
      
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-lg border p-8">

        {/* Icon */}
        <div className="flex justify-center mb-4">
          <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-2xl">
            📅
          </div>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-semibold text-center text-gray-800">
          Welcome to FlowTrack
        </h2>
        <p className="text-center text-gray-500 mt-1 mb-6">
          Your personal period tracking companion
        </p>

        {/* Tabs */}
        <div className="flex bg-gray-100 rounded-full p-1 mb-6">
          <div className="flex-1 text-center py-2 rounded-full bg-white font-medium text-gray-800 shadow">
            Log In
          </div>
          <Link
            href="/signup"
            className="flex-1 text-center py-2 text-gray-500 hover:text-gray-700 transition-colors"
          >
            Sign Up
          </Link>
        </div>

        {/* 👈 Removed the inline {error && ...} message block from here */}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Email */}
          <div>
            <label className="text-sm text-gray-600 block mb-1">
              Email
            </label>
            <input
              name="email"
              type="email"
              placeholder="you@example.com"
              required
              disabled={loading}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-purple-50 border border-purple-100 focus:outline-none focus:ring-2 focus:ring-purple-400 disabled:opacity-60"
            />
          </div>

          {/* Password with Eye Toggle */}
          <div>
            <label className="text-sm text-gray-600 block mb-1">
              Password
            </label>

            <div className="relative">
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                required
                disabled={loading}
                onChange={handleChange}
                className="w-full px-4 py-3 pr-12 rounded-xl bg-purple-50 border border-purple-100 focus:outline-none focus:ring-2 focus:ring-purple-400 disabled:opacity-60"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            disabled={loading}
            className="w-full bg-purple-600 text-white py-3 rounded-xl hover:bg-purple-700 transition disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Log In"}
          </button>
        </form>

        {/* Footer */}
        <div className="text-center mt-6">
          <Link
            href="/"
            className="text-sm text-purple-600 hover:underline"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}