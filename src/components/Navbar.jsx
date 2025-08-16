import { useState, useEffect } from "react";
import { SunIcon, MoonIcon, Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";
import graduate from "../assets/graduate.png";
import profile from "../assets/profile.jpg";
import { Link } from "react-router-dom";


export default function Navbar({ totalStudents = 0 }) {
  // Dark mode state
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme === "dark";
  });

  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Left: Logo + Company Name */}
        <div className="flex items-center gap-2">
          <img src={graduate} alt="Logo" className="h-10 w-10 object-contain" />
          <span className="text-xl font-semibold text-gray-900 dark:text-white">
            EduManage
          </span>
        </div>

        {/* Mobile menu button */}
        <button
          className="sm:hidden p-2 rounded-md bg-gray-200 dark:bg-gray-700"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? (
            <XMarkIcon className="h-6 w-6 text-gray-800 dark:text-gray-200" />
          ) : (
            <Bars3Icon className="h-6 w-6 text-gray-800 dark:text-gray-200" />
          )}
        </button>

        {/* Center: Navigation Links */}
        <div
          className={`flex-col sm:flex-row sm:flex sm:static absolute sm:gap-6 gap-4 font-semibold 
          bg-white dark:bg-gray-900 sm:bg-transparent sm:dark:bg-transparent 
          left-0 w-full sm:w-auto px-6 sm:px-0 py-4 sm:py-0 shadow-md sm:shadow-none 
          transition-all duration-300 ease-in-out 
          ${menuOpen ? "top-16 flex" : "top-[-400px] hidden sm:flex"}`}
        >
          <Link
    to="/"
    className="text-gray-700 dark:text-gray-300 hover:text-blue-500 transition-colors"
    onClick={() => setMenuOpen(false)}
  >
    Dashboard
  </Link>
  <Link
    to="/students"
    className="text-gray-700 dark:text-gray-300 hover:text-blue-500 transition-colors"
    onClick={() => setMenuOpen(false)}
  >
    Students
  </Link>
  <Link
    to="/add-student"
    className="text-gray-700 dark:text-gray-300 hover:text-blue-500 transition-colors"
    onClick={() => setMenuOpen(false)}
  >
    Add Student
  </Link>
        </div>

        {/* Right: Student Count + Profile + Dark Mode */}
        <div className="hidden sm:flex items-center gap-5">
          <div className="bg-blue-500 text-white px-3 py-2 rounded-lg text-sm font-medium shadow-sm transition-all duration-300">
            {totalStudents} Students
          </div>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:scale-110 transition-all"
            aria-label="Toggle dark mode"
          >
            {darkMode ? (
              <MoonIcon className="h-5 w-5 text-yellow-400" />
            ) : (
              <SunIcon className="h-5 w-5 text-yellow-500" />
            )}
          </button>

          <img
            src={profile}
            alt="Profile"
            className="h-10 w-10 rounded-full object-cover border-2 border-blue-500"
          />
        </div>
      </div>

      {/* Right section for mobile */}
      {menuOpen && (
        <div className="flex flex-col sm:hidden px-6 pb-4 gap-4">
          <div className="bg-blue-500 text-white px-3 py-2 rounded-lg text-sm font-medium shadow-sm transition-all duration-300 w-fit">
            {totalStudents} Students
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:scale-110 transition-all"
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <MoonIcon className="h-5 w-5 text-yellow-400" />
              ) : (
                <SunIcon className="h-5 w-5 text-yellow-500" />
              )}
            </button>
            <img
              src={profile}
              alt="Profile"
              className="h-10 w-10 rounded-full object-cover border-2 border-blue-500"
            />
          </div>
        </div>
      )}
    </nav>
  );
}
