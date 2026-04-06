import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function TransactionsLineChart({ data }) {
  const groupedData = Object.values(
  data.reduce((acc, curr) => {
    if (!acc[curr.date]) {
      acc[curr.date] = { date: curr.date, amount: 0 };
    }

    acc[curr.date].amount +=
      curr.type === "Income" ? curr.amount : -curr.amount;

    return acc;
  }, {})
  );
  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200 w-full">
      
      <h2 className="text-lg font-semibold text-gray-700 mb-4">
        Monthly Net Transactions
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={groupedData}>

          {/* GRID (adds clarity) */}
          <CartesianGrid strokeDasharray="3 3" />

          {/* AXES */}
          <XAxis dataKey="date" />
          <YAxis />

          {/* TOOLTIP */}
          <Tooltip />

          {/* MAIN LINE */}
          <Line
            type="monotone"
            dataKey="amount"
            stroke="#4f46e5"
            strokeWidth={3}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
          />

        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}