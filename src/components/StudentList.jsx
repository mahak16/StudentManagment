import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MagnifyingGlassIcon } from "@heroicons/react/24/solid";

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function fetchStudents() {
      const res = await fetch("https://dummyjson.com/users");
      const data = await res.json();

      const transformed = data.users.map((user) => ({
        id: user.id,
        name: `${user.firstName} ${user.lastName}`,
        email: user.email,
        course: user.company?.department || "Computer Science",
        status: user.age > 20 ? "Active" : "Inactive",
      }));

      setStudents(transformed);
    }
    fetchStudents();
  }, []);

  const filtered = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase()) ||
      s.course.toLowerCase().includes(search.toLowerCase()) ||
      s.status.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="m-10">
      {/* Table wrapper with border + rounded top */}
      <div className="bg-white dark:bg-gray-800 rounded-t-xl  border border-gray-300 dark:border-gray-700 shadow-lg transition">
        
        {/* Header Row */}
        <div className="flex flex-col  sm:flex-row justify-between items-center border-b border-gray-300 dark:border-gray-700 px-6 py-3">
          <h2 className="text-lg font-bold text-gray-700 dark:text-white uppercase">
            Student Records
          </h2>

          {/* Search Box with Icon */}
          <div className="relative w-full sm:w-64 ml-[52%] mt-3 sm:mt-0">
            <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search students..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-3 py-2 w-full rounded-xl border border-gray-300 dark:border-gray-700 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
           <div className="flex justify-end p-4">
          <Link
            to="/students"
            className=" px-4 py-2 bg-gradient-to-br from-cyan-300 to-blue-500 text-white rounded-lg hover:text-purple-700 transition"
        >
            View Full Table
          </Link>
        </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto ">
          <table className="w-full border-collapse ">
            <thead>
              <tr className="bg-gray-100 dark:bg-gray-700  text-gray-500 dark:text-gray-200 uppercase ">
                
                <th className="py-3 px-6 text-left">ID</th>
                <th className="py-3 px-6 text-left">Student</th>
                <th className="py-3 px-6 text-left">Department</th>
                <th className="py-3 px-6 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.slice(0, 4).map((s) => (
                <tr
                  key={s.id}
                  className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600"
                >
                    <td className="py-3 px-6 text-gray-800 dark:text-gray-200">{s.id}</td>
                  {/* Student column with Name + Email */}
                  <td className="py-3 px-6">
                    <div className="font-semibold text-gray-900 dark:text-white">
                      {s.name}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {s.email}
                    </div>
                  </td>

                  {/* ID column */}
                  

                  {/* Course column */}
                  <td className="py-3 px-6 text-gray-800 dark:text-gray-200">{s.course}</td>

                  {/* Status column */}
                  <td
                    className={`py-3 px-6 font-medium ${
                      s.status === "Active" ? "text-green-600" : "text-red-500"
                    }`}
                  >
                    {s.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

       
      </div>
    </div>
  );
}
