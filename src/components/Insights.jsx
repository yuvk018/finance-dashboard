import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { motion } from "framer-motion";

const Insights = () => {
  const { transactions } = useContext(AppContext);

  const categoryMap = {};

  transactions.forEach((t) => {
    if (t.type === "expense") {
      categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
    }
  });

  let highestCategory = "N/A";
  let highestAmount = 0;

  Object.keys(categoryMap).forEach((cat) => {
    if (categoryMap[cat] > highestAmount) {
      highestAmount = categoryMap[cat];
      highestCategory = cat;
    }
  });

  const monthly = {};

  transactions.forEach((t) => {
    const month = new Date(t.date).toLocaleString("en-IN", {
      month: "short",
      year: "numeric",
    });

    if (!monthly[month]) {
      monthly[month] = { income: 0, expense: 0 };
    }

    monthly[month][t.type] += t.amount;
  });

  const months = Object.keys(monthly).sort((a, b) => new Date(a) - new Date(b));
  const latest = months[months.length - 1];
  const prev = months[months.length - 2];

  let comparison = "Not enough data";

  if (latest && prev) {
    const diff = monthly[latest].expense - monthly[prev].expense;

    if (diff > 0) {
      comparison = `Spending increased by ₹${diff}`;
    } else if (diff < 0) {
      comparison = `Spending decreased by ₹${Math.abs(diff)}`;
    } else {
      comparison = "Spending remained the same";
    }
  }

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const observation =
    totalExpense > totalIncome
      ? "You are spending more than you earn"
      : "Your finances are balanced";

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card delay={0} title="Top Spending">
        {highestCategory} (₹{highestAmount})
      </Card>

      <Card delay={0.2} title="Monthly Trend">
        {comparison}
      </Card>

      <Card delay={0.4} title="Insight">
        {observation}
      </Card>
    </div>
  );
};

const Card = ({ title, children, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    whileHover={{ scale: 1.03 }}
    className="p-5 rounded-2xl bg-gradient-to-br from-indigo-50 to-white dark:from-gray-800 dark:to-gray-900 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition"
  >
    <h2 className="text-sm text-gray-500 dark:text-gray-400 mb-2">{title}</h2>
    <p className="text-lg font-semibold">{children}</p>
  </motion.div>
);

export default Insights;
