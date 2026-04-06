import {
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { useFinanceStore } from "../store/financeStore";

export default function CategoryPieChart() {
  const transactions = useFinanceStore((s) => s.transactions);

  // ✅ Group by category (only expenses)
  const data = Object.values(
    transactions
      .filter((t) => t.type === "Expense")
      .reduce((acc, curr) => {
        if (!acc[curr.category]) {
          acc[curr.category] = { name: curr.category, value: 0 };
        }
        acc[curr.category].value += curr.amount;
        return acc;
      }, {})
  );

  // 🎨 Colors
  const COLORS = ["#4f46e5", "#22c55e", "#ef4444", "#f59e0b", "#06b6d4"];

  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200 w-full">
      
      <h2 className="text-lg font-semibold text-gray-700 mb-4">
        Category Breakdown
      </h2>

      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={90}
            label
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}