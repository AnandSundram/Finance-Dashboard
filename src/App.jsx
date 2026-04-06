import Sidebar from "./components/Sidebar";
import TopNavbar from "./components/TopNavbar";
import SummaryCards from "./components/SummaryCards";
import TransactionsLineChart from "./components/TransactionsLineChart";
import CategoryPieChart from "./components/CategoryPieChart";
import TransactionsTable from "./components/TransactionsTable";
import RoleSwitcher from "./components/RoleSwitcher";
import AddTransactionForm from "./components/AddTransactionForm";
import Insights from "./components/Insights";
import { useFinanceStore } from "./store/financeStore";

function App() {
  // ✅ Get data from store
  const transactions = useFinanceStore((s) => s.transactions);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300 flex">

      <Sidebar />

      <div className="flex-1 flex flex-col md:ml-60">
        
        <TopNavbar />

        <main className="p-6 space-y-8 w-full max-w-7xl mx-auto text-gray-800 dark:text-gray-100">

          {/* Top Section */}
          <div className="space-y-4">
            <RoleSwitcher />
            <Insights />
          </div>

          {/* Cards */}
          <SummaryCards />

          {/* Add Transaction */}
          <AddTransactionForm />

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <TransactionsLineChart data={transactions} />
            <CategoryPieChart />
          </div>

          {/* Table */}
          <TransactionsTable />

        </main>
      </div>
    </div>
  );
}

export default App;