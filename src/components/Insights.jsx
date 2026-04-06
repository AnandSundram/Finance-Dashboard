import { useFinanceStore } from "../store/financeStore";

export default function Insights() {
  const transactions = useFinanceStore((s) => s.transactions);

  const highestCategory = Object.entries(
    transactions.reduce((acc, t) => {
      if (t.type === "Expense") {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
      }
      return acc;
    }, {})
  ).sort((a, b) => b[1] - a[1])[0];

 return (
  <div className="flex justify-end">
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 w-full md:w-1/3">
      <h2 className="text-sm text-gray-500">Top Spending</h2>
      <p className="text-xl font-bold text-gray-800">
        {highestCategory ? highestCategory[0] : "N/A"}
      </p>
    </div>
  </div>
);
}