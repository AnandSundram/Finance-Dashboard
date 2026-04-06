import { useFinanceStore } from '../store/financeStore';
import { useState } from 'react';

export default function RoleSwitcher() {
  const role = useFinanceStore((s) => s.role);
  const setRole = useFinanceStore((s) => s.setRole);

  return (
    <div className="bg-white dark:bg-gray-800 
    border border-gray-200 dark:border-gray-700 
    rounded-2xl p-4 flex justify-between items-center 
    shadow-sm transition-colors duration-300">

      {/* LEFT */}
      <div>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Current Role
        </p>
        <p className="font-semibold text-gray-800 dark:text-white">
          {role}
        </p>
      </div>

      {/* RIGHT */}
      <div className="flex gap-2">
        <button
          onClick={() => setRole("Admin")}
          className={`px-3 py-1 rounded-lg text-sm ${
            role === "Admin"
              ? "bg-indigo-600 text-white"
              : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
          }`}
        >
          Admin
        </button>

        <button
          onClick={() => setRole("User")}
          className={`px-3 py-1 rounded-lg text-sm ${
            role === "User"
              ? "bg-indigo-600 text-white"
              : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
          }`}
        >
          User
        </button>
      </div>
    </div>
  );
}
