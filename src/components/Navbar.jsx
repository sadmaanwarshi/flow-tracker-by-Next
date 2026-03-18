"use client";

import Link from "next/link";
import { useAuth } from "../app/AuthContex/page"; // Adjust path based on your folder structure

export default function Navbar() {
  const { logout } = useAuth();

  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-white shadow">
      {/* Notice the change from 'to' to 'href' */}
      <Link href="/dashboard" className="font-semibold text-lg">
        FlowTrack
      </Link>
      
      <button onClick={logout} className="text-sm text-red-500 hover:text-red-700 transition-colors">
        Logout
      </button>
    </nav>
  );
}