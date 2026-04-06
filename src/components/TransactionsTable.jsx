import { useFinanceStore } from "../store/financeStore";
import { useMemo } from "react";

const categoryOptions = [
  "All", "Salary", "Groceries", "Transport",
  "Utilities", "Freelance", "Dining",
  "Shopping", "Investment",
];

const typeOptions = ["All", "Income", "Expense"];

export default function TransactionsTable() {
  const transactions = useFinanceStore((s) => s.transactions);
  const filter = useFinanceStore((s) => s.filter);
  const setFilter = useFinanceStore((s) => s.setFilter);

  if (!filter) return null;

  const filtered = useMemo(() => {
    return transactions.filter((t) => {
      const matchesSearch =
        !filter.search ||
        t.category.toLowerCase().includes(filter.search.toLowerCase()) ||
        t.type.toLowerCase().includes(filter.search.toLowerCase());

      const matchesType =
        filter.type === "All" || t.type === filter.type;

      const matchesCategory =
        filter.category === "All" || t.category === filter.category;

      return matchesSearch && matchesType && matchesCategory;
    });
  }, [transactions, filter]);

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm 
    border border-gray-200 dark:border-gray-700 w-full 
    transition-colors duration-300">

      {/* FILTERS */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">

        <input
          type="text"
          placeholder="Search..."
          className="border border-gray-300 dark:border-gray-600 
          bg-white dark:bg-gray-700 
          text-gray-800 dark:text-white 
          rounded-xl px-4 py-2 flex-1 
          focus:outline-none focus:ring-2 focus:ring-indigo-400"
          value={filter.search || ""}
          onChange={(e) =>
            setFilter((prev) => ({ ...prev, search: e.target.value }))
          }
        />

        <select
          className="border border-gray-300 dark:border-gray-600 
          bg-white dark:bg-gray-700 
          text-gray-800 dark:text-white 
          rounded-xl px-4 py-2 
          focus:outline-none focus:ring-2 focus:ring-indigo-400"
          value={filter.type || "All"}
          onChange={(e) =>
            setFilter((prev) => ({ ...prev, type: e.target.value }))
          }
        >
          {typeOptions.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>

        <select
          className="border border-gray-300 dark:border-gray-600 
          bg-white dark:bg-gray-700 
          text-gray-800 dark:text-white 
          rounded-xl px-4 py-2 
          focus:outline-none focus:ring-2 focus:ring-indigo-400"
          value={filter.category || "All"}
          onChange={(e) =>
            setFilter((prev) => ({ ...prev, category: e.target.value }))
          }
        >
          {categoryOptions.map((cat) => (
            <option key={cat}>{cat}</option>
          ))}
        </select>

      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm rounded-xl overflow-hidden">

          <thead className="bg-gray-50 dark:bg-gray-700 
          text-gray-600 dark:text-gray-200 uppercase text-xs">
            <tr>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-left">Amount</th>
              <th className="p-3 text-left">Category</th>
              <th className="p-3 text-left">Type</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 dark:divide-gray-700">

            {filtered.length === 0 && (
              <tr>
                <td colSpan={4} className="text-center p-6 text-gray-400">
                  No transactions found.
                </td>
              </tr>
            )}

            {filtered.map((t) => (
              <tr
                key={t.id}
                className="hover:bg-gray-50 dark:hover:bg-gray-700 transition"
              >
                <td className="p-3 text-gray-700 dark:text-gray-200">
                  {t.date}
                </td>

                <td className="p-3 font-semibold text-gray-900 dark:text-white">
                  ₹{Number(t.amount).toLocaleString()}
                </td>

                <td className="p-3 text-gray-600 dark:text-gray-300">
                  {t.category}
                </td>

                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      t.type === "Income"
                        ? "bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300"
                        : "bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300"
                    }`}
                  >
                    {t.type}
                  </span>
                </td>
              </tr>
            ))}

          </tbody>
        </table>
      </div>
    </div>
  );
}