"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const { user, role, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex-shrink-0 flex items-center text-xl font-bold">
            <Link href="/">ProjectPortal</Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-4 items-center">
            <Link href="/">Home</Link>
            {role === "student" && (
              <>
                <Link href="/student/projects">My Projects</Link>
                <Link href="/student/upload">Upload Project</Link>
              </>
            )}
            {role === "teacher" && (
              <>
                <Link href="/teacher/review">Review Projects</Link>
                <Link href="/teacher/students">Students</Link>
              </>
            )}
            {user ? (
              <button
                onClick={logout}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Logout
              </button>
            ) : (
              <Link
                href="/login"
                className="bg-blue-500 text-white px-3 py-1 rounded"
              >
                Login
              </Link>
            )}
          </div>

          {/* Mobile Hamburger */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-max-height duration-300 ease-in-out overflow-hidden ${
          isOpen ? "max-h-60" : "max-h-0"
        }`}
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          <Link href="/" className="block px-3 py-2 rounded-md hover:bg-gray-100">
            Home
          </Link>
          {role === "student" && (
            <>
              <Link href="/student/projects" className="block px-3 py-2 rounded-md hover:bg-gray-100">
                My Projects
              </Link>
              <Link href="/student/upload" className="block px-3 py-2 rounded-md hover:bg-gray-100">
                Upload Project
              </Link>
            </>
          )}
          {role === "teacher" && (
            <>
              <Link href="/teacher/review" className="block px-3 py-2 rounded-md hover:bg-gray-100">
                Review Projects
              </Link>
              <Link href="/teacher/students" className="block px-3 py-2 rounded-md hover:bg-gray-100">
                Students
              </Link>
            </>
          )}
          {user ? (
            <button
              onClick={logout}
              className="w-full text-left px-3 py-2 rounded-md bg-red-500 text-white"
            >
              Logout
            </button>
          ) : (
            <Link
              href="/login"
              className="block px-3 py-2 rounded-md bg-blue-500 text-white"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
