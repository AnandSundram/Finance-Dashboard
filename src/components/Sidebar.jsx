import { FaChartPie, FaTable, FaHome } from "react-icons/fa";

const navItems = [
  { label: "Dashboard", icon: <FaHome />, href: "#" },
  { label: "Transactions", icon: <FaTable />, href: "#" },
  { label: "Categories", icon: <FaChartPie />, href: "#" },
];

export default function Sidebar() {
  return (
    <aside className="fixed top-0 left-0 h-screen w-60 bg-gray-900 text-gray-300 flex flex-col px-6 py-8 z-30">

      {/* LOGO */}
      <div className="text-2xl font-bold mb-10 text-white">
        FinanceDash
      </div>

      {/* NAV */}
      <nav className="flex flex-col gap-2">
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-800 hover:text-white transition-all duration-200 group"
          >
            <span className="text-lg group-hover:scale-110 transition">
              {item.icon}
            </span>
            <span className="text-sm font-medium">{item.label}</span>
          </a>
        ))}
      </nav>

      {/* FOOTER */}
      <div className="mt-auto text-xs text-gray-500 pt-10">
        © 2026 FinanceDash
      </div>

    </aside>
  );
}