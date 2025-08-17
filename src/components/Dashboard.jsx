import { useState, useEffect } from "react";
import { UserGroupIcon, CalendarDaysIcon, AcademicCapIcon } from "@heroicons/react/24/solid";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from "recharts";

export default function Dashboard() {
  const [students, setStudents] = useState([]);
  const [courseData, setCourseData] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/users")
      .then((res) => res.json())
      .then((data) => {
        setStudents(data.users);
      });
  }, []);

  // Process data for department + gender chart
  useEffect(() => {
    if (students.length > 0) {
      const departmentMap = {};
      students.forEach((student) => {
        const dept = student.company.department || "Unknown";
        const gender = student.gender;

        if (!departmentMap[dept]) {
          departmentMap[dept] = { department: dept, male: 0, female: 0 };
        }

        if (gender === "male") departmentMap[dept].male += 1;
        if (gender === "female") departmentMap[dept].female += 1;
      });

      setCourseData(Object.values(departmentMap));
    }
  }, [students]);

  // Helper: Calculate age
  const getAge = (birthDate) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
    return age;
  };

  // Calculate dynamic card values
  const totalStudents = students.length;

  const newThisMonth = students.filter((student) => {
    const birth = new Date(student.birthDate);
    const now = new Date();
    return birth.getMonth() === now.getMonth() && birth.getFullYear() === now.getFullYear();
  }).length;

  const graduating = students.filter((student) => getAge(student.birthDate) >= 20).length;

  return (
    <div className="bg-white dark:bg-gray-900 transition-colors duration-300 m-10">
      <div className="bg-gradient-to-br from-blue-300 rounded-4xl min-h-100 via-blue-500 to-purple-600 dark:from-gray-900 dark:via-gray-800 dark:to-black p-6 transition-colors duration-500">
        <div className="max-w-7xl mx-auto text-center">
          {/* Welcome Section */}
          <h1 className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-lg mb-3 mt-4">
            Welcome to Student Management
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-15">
            Track student records, monitor progress, and manage everything in one place.
          </p>

          {/* Cards Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white/30 dark:bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-xl hover:scale-105 transition-transform duration-300 flex justify-between items-center">
              <div className="text-left">
                <h2 className="text-xl font-semibold text-white dark:text-gray-200">Total Students</h2>
                <p className="mt-2 text-3xl font-bold text-white dark:text-white">{totalStudents}</p>
              </div>
              <UserGroupIcon className="h-14 w-14 text-purple-600 dark:text-purple-400" />
            </div>

            <div className="bg-white/30 dark:bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-xl hover:scale-105 transition-transform duration-300 flex justify-between items-center">
              <div className="text-left">
                <h2 className="text-xl font-semibold text-white dark:text-gray-200">New This Month</h2>
                <p className="mt-2 text-3xl font-bold text-white dark:text-white">{newThisMonth}</p>
              </div>
              <CalendarDaysIcon className="h-14 w-14 text-blue-600 dark:text-blue-400" />
            </div>

            <div className="bg-white/30 dark:bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-xl hover:scale-105 transition-transform duration-300 flex justify-between items-center">
              <div className="text-left">
                <h2 className="text-xl font-semibold text-white dark:text-gray-200">Graduating</h2>
                <p className="mt-2 text-3xl font-bold text-white dark:text-white">{graduating}</p>
              </div>
              <AcademicCapIcon className="h-14 w-14 text-green-600 dark:text-green-400" />
            </div>
          </div>

          {/* Department + Gender Chart */}
          <div className="bg-white/80 dark:bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-xl">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-200 mb-4">Students by Department & Gender</h2>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={courseData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="department" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="male" stackId="a" fill="#4f46e5" />
                <Bar dataKey="female" stackId="a" fill="#ec4899" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
