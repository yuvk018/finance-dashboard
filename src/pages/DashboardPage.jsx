import { useContext } from "react";
import { AppContext } from "../context/AppContext";

import SummaryCards from "../components/SummaryCards";
import TransactionList from "../components/TransactionList";
import Charts from "../components/Charts";
import Insights from "../components/Insights";
import RoleSwitcher from "../components/RoleSwitcher";

const DashboardPage = () => {
  const { darkMode, setDarkMode } = useContext(AppContext);

  return (
    <div className="p-4 md:p-10 max-w-7xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
          Finance Dashboard
        </h1>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setDarkMode((prev) => !prev)}
            className="px-3 py-1.5 rounded-lg bg-gray-200 dark:bg-gray-700 text-sm"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          <RoleSwitcher />
        </div>
      </div>

      <SummaryCards />
      <Insights />
      <Charts />
      <TransactionList />
    </div>
  );
};

export default DashboardPage;
