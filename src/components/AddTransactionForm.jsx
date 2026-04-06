import { useState } from 'react';
import { useFinanceStore } from '../store/financeStore';

const categories = [
  'Salary', 'Groceries', 'Transport', 'Utilities',
  'Freelance', 'Dining', 'Shopping', 'Investment'
];

export default function AddTransactionForm() {
  const role = useFinanceStore((s) => s.role);
  const addTransaction = useFinanceStore((s) => s.addTransaction);

  const [form, setForm] = useState({
    date: '',
    amount: '',
    category: categories[0],
    type: 'Income',
  });

  const [error, setError] = useState('');

  if (role !== 'Admin') return null;

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.date || !form.amount) {
      setError('All fields are required.');
      return;
    }

    addTransaction({
      ...form,
      amount: Number(form.amount),
    });

    setForm({
      date: '',
      amount: '',
      category: categories[0],
      type: 'Income',
    });

    setError('');
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm 
      border border-gray-200 dark:border-gray-700 
      mb-6 flex flex-col gap-4 transition-colors duration-300"
    >
      <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-100">
        Add Transaction
      </h2>

      <div className="flex flex-col sm:flex-row gap-3">

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          className="border border-gray-300 dark:border-gray-600 
          bg-white dark:bg-gray-700 
          text-gray-800 dark:text-white 
          rounded-xl px-4 py-2 flex-1 
          focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />

        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={form.amount}
          onChange={handleChange}
          className="border border-gray-300 dark:border-gray-600 
          bg-white dark:bg-gray-700 
          text-gray-800 dark:text-white 
          rounded-xl px-4 py-2 flex-1 
          focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />

        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          className="border border-gray-300 dark:border-gray-600 
          bg-white dark:bg-gray-700 
          text-gray-800 dark:text-white 
          rounded-xl px-4 py-2 flex-1 
          focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <select
          name="type"
          value={form.type}
          onChange={handleChange}
          className="border border-gray-300 dark:border-gray-600 
          bg-white dark:bg-gray-700 
          text-gray-800 dark:text-white 
          rounded-xl px-4 py-2 flex-1 
          focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          <option value="Income">Income</option>
          <option value="Expense">Expense</option>
        </select>

      </div>

      {error && (
        <p className="text-red-500 text-sm">{error}</p>
      )}

      <button
        type="submit"
        className="bg-indigo-600 text-white px-5 py-2 rounded-xl self-end 
        hover:bg-indigo-700 transition-all duration-200"
      >
        Add Transaction
      </button>
    </form>
  );
}