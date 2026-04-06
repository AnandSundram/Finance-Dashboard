import DarkModeToggle from "./DarkModeToggle";

export default function TopNavbar() {
  return (
    <div className="flex justify-between items-center w-full">
  
  {/* LEFT SIDE */}
  <h1 className="text-lg font-medium text-gray-700 dark:text-gray-300">
  Dashboard
  </h1>

  {/* RIGHT SIDE */}
  <div className="flex items-center gap-4">
    <span className="text-sm text-gray-500 dark:text-gray-300">
      April 2026
    </span>

    <DarkModeToggle />
  </div>

  </div>
  );
}