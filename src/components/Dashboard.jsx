import { useState } from "react";
import { UserGroupIcon, CalendarDaysIcon, AcademicCapIcon } from "@heroicons/react/24/solid";


export default function Dashboard() {
  // Example dynamic values (replace later with API data)
  const [totalStudents] = useState(245);
  const [newThisMonth] = useState(12);
  const [graduating] = useState(30);

  return (
    <div className="bg-white dark:bg-gray-900  transition-colors duration-300 m-10">
    <div className=" bg-gradient-to-br from-blue-300 rounded-4xl min-h-100 via-blue-500 to-purple-600 dark:from-gray-900 dark:via-gray-800 dark:to-black p-6 transition-colors duration-500 ">
      <div className="max-w-7xl mx-auto text-center">
        
        {/* Welcome Section */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-lg mb-3 mt-4">
          Welcome to Student Management
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-15">
          Track student records, monitor progress, and manage everything in one place.
        </p>

        {/* Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Total Students */}
          <div className="bg-white/30 dark:bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-xl hover:scale-105 transition-transform duration-300 flex justify-between items-center">
            <div className="text-left">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-200">Total Students</h2>
              <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">{totalStudents}</p>
            </div>
            <UserGroupIcon className="h-14 w-14 text-purple-600 dark:text-purple-400" />
          </div>

          {/* New This Month */}
          <div className="bg-white/30 dark:bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-xl hover:scale-105 transition-transform duration-300 flex justify-between items-center">
            <div className="text-left">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-200">New This Month</h2>
              <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">{newThisMonth}</p>
            </div>
            <CalendarDaysIcon className="h-14 w-14 text-blue-600 dark:text-blue-400" />
          </div>

          {/* Graduating */}
          <div className="bg-white/30 dark:bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-xl hover:scale-105 transition-transform duration-300 flex justify-between items-center">
            <div className="text-left">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-200">Graduating</h2>
              <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">{graduating}</p>
            </div>
            <AcademicCapIcon className="h-14 w-14 text-green-600 dark:text-green-400" />
          </div>

        </div>
      </div>
    </div>
    </div>
  );
}
