import { useFinanceStore } from '../store/financeStore';

export default function SummaryCards() {
  const transactions = useFinanceStore((s) => s.transactions);

  const income = transactions
    .filter((t) => t.type === 'Income')
    .reduce((sum, t) => sum + t.amount, 0);

  const expenses = transactions
    .filter((t) => t.type === 'Expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expenses;

  const cards = [
    {
      label: 'Total Income',
      value: income,
      color: 'text-green-600',
    },
    {
      label: 'Total Expense',
      value: expenses,
      color: 'text-red-500',
    },
    {
      label: 'Balance',
      value: balance,
      color: 'text-blue-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {cards.map((card) => (
        <div
           key={card.label}
            className="bg-white dark:bg-gray-800 
              text-gray-800 dark:text-gray-100 
              border border-gray-200 dark:border-gray-700 
              p-5 rounded-2xl shadow-sm 
              hover:shadow-lg hover:-translate-y-1 
              transition-all duration-300"
        >
          <p className="text-sm text-gray-500">{card.label}</p>

          <h2 className={`text-2xl font-semibold ${card.color}`}>
            ₹{card.value.toLocaleString()}
          </h2>
        </div>
      ))}
    </div>
  );
}