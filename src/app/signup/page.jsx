"use client";

import { useState } from "react";
import Link from "next/link"; 
import { useRouter } from "next/navigation"; 
import toast from "react-hot-toast"; // 👉 1. Import toast
import { useAuth } from "../AuthContex/page"; // Adjust path as needed

export default function Signup() {
  const { signup } = useAuth();
  const router = useRouter(); 

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    age: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  // 👉 2. Removed the local 'error' state completely!
  const [loading, setLoading] = useState(false);

  // ✅ Real-time password match state
  const passwordsMatch =
    form.password &&
    form.confirmPassword &&
    form.password === form.confirmPassword;

  const passwordsMismatch =
    form.confirmPassword &&
    form.password !== form.confirmPassword;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!passwordsMatch) {
      toast.error("Passwords do not match"); // 👉 3. Use toast for validation
      return;
    }

    setLoading(true);

    try {
      const { confirmPassword, ...payload } = form;
      const user = await signup(payload);

      toast.success("Account created successfully!"); // 👉 4. Show success

      if (user.is_setup_completed) {
        router.push("/dashboard"); 
      } else {
        router.push("/setup"); 
      }
    } catch (err) {
      // 👉 5. Extract the backend message ("An account with this email already exists")
      const errorMessage = err.response?.data?.message || err.message || "Signup failed. Try again.";
      
      // 👉 6. Fire the red toast notification
      toast.error(errorMessage, { duration: 5000 });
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
          Create your personal period tracking account
        </p>

        {/* Tabs */}
        <div className="flex bg-gray-100 rounded-full p-1 mb-6">
          <Link
            href="/login" 
            className="flex-1 text-center py-2 text-gray-500 hover:text-gray-700 transition-colors"
          >
            Log In
          </Link>
          <div className="flex-1 text-center py-2 rounded-full bg-white font-medium text-gray-800 shadow">
            Sign Up
          </div>
        </div>

        {/* 👉 7. Removed the inline {error && ...} red text box from here */}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Name */}
          <input
            name="name"
            placeholder="Full name"
            required
            disabled={loading}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-purple-50 border border-purple-100 focus:outline-none focus:ring-2 focus:ring-purple-400 disabled:opacity-60"
          />

          {/* Email */}
          <input
            name="email"
            type="email"
            placeholder="Email address"
            required
            disabled={loading}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-purple-50 border border-purple-100 focus:outline-none focus:ring-2 focus:ring-purple-400 disabled:opacity-60"
          />

          {/* Password */}
          <div className="relative">
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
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

          {/* Confirm Password */}
          <div className="relative">
            <input
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm password"
              required
              disabled={loading}
              onChange={handleChange}
              className={`w-full px-4 py-3 pr-12 rounded-xl bg-purple-50 border ${
                passwordsMatch
                  ? "border-green-400"
                  : passwordsMismatch
                  ? "border-red-400"
                  : "border-purple-100"
              } focus:outline-none focus:ring-2 focus:ring-purple-400 disabled:opacity-60`}
            />
            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
            >
              {showConfirmPassword ? "🙈" : "👁️"}
            </button>
          </div>

          {/* Live Match Message */}
          {passwordsMatch && (
            <p className="text-green-600 text-sm">
              ✔ Passwords match
            </p>
          )}
          {passwordsMismatch && (
            <p className="text-red-600 text-sm">
              ✖ Passwords do not match
            </p>
          )}

          {/* Age */}
          <input
            name="age"
            type="number"
            placeholder="Age"
            required
            disabled={loading}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-purple-50 border border-purple-100 focus:outline-none focus:ring-2 focus:ring-purple-400 disabled:opacity-60"
          />

          {/* Submit */}
          <button
            disabled={loading || !passwordsMatch}
            className="w-full bg-purple-600 text-white py-3 rounded-xl hover:bg-purple-700 transition disabled:opacity-50"
          >
            {loading ? "Creating account..." : "Sign Up"}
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