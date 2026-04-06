import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const SummaryCards = () => {
  const { transactions } = useContext(AppContext);

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expense;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      <Card title="Total Balance" value={balance} />
      <Card title="Income" value={income} />
      <Card title="Expenses" value={expense} />
    </div>
  );
};

const Card = ({ title, value }) => {
  const isIncome = title.toLowerCase().includes("income");
  const isExpense = title.toLowerCase().includes("expense");

  return (
    <div
      className={`p-5 rounded-2xl border shadow-sm hover:shadow-md transition
      ${isIncome && "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700"}
      ${isExpense && "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-700"}
      ${!isIncome && !isExpense && "bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700"}
      `}
    >
      <h2 className="text-sm text-gray-500 dark:text-gray-400">{title}</h2>

      <p
        className={`text-2xl font-semibold mt-2
        ${isIncome && "text-green-600"}
        ${isExpense && "text-red-600"}
        `}
      >
        ₹{value.toLocaleString()}
      </p>
    </div>
  );
};

export default SummaryCards;
