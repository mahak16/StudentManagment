import React from "react";
import {
  UserPlusIcon,
  UserIcon,
  EnvelopeIcon,
  PhoneIcon,
  CalendarIcon,
  BookOpenIcon,
  HomeIcon,
} from "@heroicons/react/24/solid";
import { PlusIcon, XMarkIcon } from "@heroicons/react/24/solid";

export default function NewStudent() {
  return (
    <div className="m-10 rounded-xl border border-gray-300 shadow-xl bg-white dark:bg-gray-900 dark:border-gray-700">
      {/* Header */}
      <div className="flex items-center gap-3 px-6 py-4 border-b border-gray-200 rounded-t-xl ">
        <div className="p-2 rounded-lg text-white bg-gradient-to-r from-blue-500 to-purple-500">
          <UserPlusIcon className="h-6 w-6  " />
        </div>
        <h2 className="text-xl font-semibold text-gray-700 ">Add New Student</h2>
      </div>

      {/* Form */}
      <form className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* First Name */}
        <div>
          <label className="flex items-center gap-2 font-medium text-gray-700 dark:text-gray-200 mb-1">
            <UserIcon className="h-5 w-5 text-blue-600" />
            First Name
          </label>
          <input
            type="text"
            placeholder="What's your first name?"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-800 dark:text-white dark:border-gray-600"
          />
        </div>

        {/* Last Name */}
        <div>
          <label className="flex items-center gap-2 font-medium text-gray-700 dark:text-gray-200 mb-1">
            <UserIcon className="h-5 w-5 text-blue-600" />
            Last Name
          </label>
          <input
            type="text"
            placeholder="And your last name?"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-800 dark:text-white dark:border-gray-600"
          />
        </div>

        {/* Email */}
        <div>
          <label className="flex items-center gap-2 font-medium text-gray-700 dark:text-gray-200 mb-1">
            <EnvelopeIcon className="h-5 w-5 text-blue-600" />
            Email Address
          </label>
          <input
            type="email"
            placeholder="We’ll never share your email 📧"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-800 dark:text-white dark:border-gray-600"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="flex items-center gap-2 font-medium text-gray-700 dark:text-gray-200 mb-1">
            <PhoneIcon className="h-5 w-5 text-blue-600" />
            Phone Number
          </label>
          <input
            type="tel"
            placeholder="Your contact number here ☎️"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-800 dark:text-white dark:border-gray-600"
          />
        </div>

        {/* Date of Birth */}
        <div>
          <label className="flex items-center gap-2 font-medium text-gray-700 dark:text-gray-200 mb-1">
            <CalendarIcon className="h-5 w-5 text-blue-600" />
            Date of Birth
          </label>
          <input
            type="date"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-800 dark:text-white dark:border-gray-600"
          />
        </div>

        {/* Course */}
        <div>
          <label className="flex items-center gap-2 font-medium text-gray-700 dark:text-gray-200 mb-1">
            <BookOpenIcon className="h-5 w-5 text-blue-600" />
            Course
          </label>
          <input
            type="text"
            placeholder="Which course are you enrolled in?"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-800 dark:text-white dark:border-gray-600"
          />
        </div>

        {/* Address (full width) */}
        <div className="md:col-span-2">
          <label className="flex items-center gap-2 font-medium text-gray-700 dark:text-gray-200 mb-1">
            <HomeIcon className="h-7 w-5 text-blue-600" />
            Address
          </label>
          <textarea
            rows="3"
            placeholder="Where do you live? 🏠"
            className="w-full h-[80%] border border-gray-300  rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-800 dark:text-white dark:border-gray-600 "
          />
        </div>

        <div className="md:col-span-2 flex justify-end gap-3">
  <button
    type="button"
    className="flex items-center gap-2 bg-gray-300 hover:text-black text-gray-600 px-4 py-2 rounded-lg transition"
  >
    <XMarkIcon className="h-5 w-5" />
    Cancel
  </button>

  <button
    type="submit"
    className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-500 hover:text-purple-700 text-white px-4 py-3 rounded-lg transition"
  >
    <PlusIcon className="h-5 w-5" />
    Add Student
  </button>
</div>
      </form>
    </div>
  );
}
