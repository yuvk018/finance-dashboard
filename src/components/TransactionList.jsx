import { useState, useContext } from "react";
import { AppContext } from "../context/AppContext";
import AddTransactionModal from "./AddTransactionModal";

const TransactionList = () => {
  const {
    transactions,
    search,
    setSearch,
    typeFilter,
    setTypeFilter,
    role,
    deleteTransaction,
  } = useContext(AppContext);

  const [open, setOpen] = useState(false);
  const [editData, setEditData] = useState(null);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [amountSort, setAmountSort] = useState("none");

  let processed = [...transactions];

  if (startDate) {
    processed = processed.filter(
      (t) => new Date(t.date) >= new Date(startDate),
    );
  }

  if (endDate) {
    processed = processed.filter((t) => new Date(t.date) <= new Date(endDate));
  }

  processed = processed.filter((t) => {
    const matchesSearch = t.category
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesType = typeFilter === "all" || t.type === typeFilter;

    return matchesSearch && matchesType;
  });

  processed.sort((a, b) => new Date(b.date) - new Date(a.date));

  if (amountSort === "low") {
    processed.sort((a, b) => a.amount - b.amount);
  } else if (amountSort === "high") {
    processed.sort((a, b) => b.amount - a.amount);
  }

  const filteredTransactions = processed;

  const exportCSV = () => {
    const headers = ["Date", "Category", "Type", "Amount"];
    const rows = filteredTransactions.map((t) => [
      t.date,
      t.category,
      t.type,
      t.amount,
    ]);

    const csvContent = [headers, ...rows].map((r) => r.join(",")).join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.csv";
    a.click();
  };

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(filteredTransactions, null, 2)], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.json";
    a.click();
  };

  return (
    <div className="bg-white dark:bg-gray-800 dark:text-gray-100 p-4 md:p-6 rounded-2xl shadow-sm">
      <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
        <h2 className="text-lg font-semibold">Transactions</h2>

        <div className="flex flex-wrap gap-2">
          {role === "admin" && (
            <button
              onClick={() => {
                setEditData(null);
                setOpen(true);
              }}
              className="px-4 py-2 bg-black text-white text-sm rounded-lg"
            >
              + Add
            </button>
          )}

          <button
            onClick={exportCSV}
            className="px-3 py-2 text-sm bg-gray-200 dark:bg-gray-700 rounded-lg"
          >
            CSV
          </button>

          <button
            onClick={exportJSON}
            className="px-3 py-2 text-sm bg-gray-200 dark:bg-gray-700 rounded-lg"
          >
            JSON
          </button>

          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-3 py-2 border rounded-lg text-sm bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          />

          <div className="flex gap-2">
            {["all", "income", "expense"].map((type) => (
              <button
                key={type}
                onClick={() => setTypeFilter(type)}
                className={`px-3 py-1.5 rounded-lg text-sm capitalize ${
                  typeFilter === type
                    ? "bg-black text-white"
                    : "bg-gray-100 dark:bg-gray-700 dark:text-white"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="px-2 py-2 border rounded-lg text-sm bg-white dark:bg-gray-700 dark:text-white"
          />

          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="px-2 py-2 border rounded-lg text-sm bg-white dark:bg-gray-700 dark:text-white"
          />

          <select
            value={amountSort}
            onChange={(e) => setAmountSort(e.target.value)}
            className="px-3 py-2 border rounded-lg text-sm bg-white dark:bg-gray-700 dark:text-white"
          >
            <option value="none">Amount</option>
            <option value="low">Low → High</option>
            <option value="high">High → Low</option>
          </select>
        </div>
      </div>

      {filteredTransactions.length === 0 ? (
        <div className="text-center text-gray-400 py-10">
          No transactions found
        </div>
      ) : (
        <div className="w-full overflow-x-auto">
          <table className="min-w-[600px] w-full text-sm">
            <thead>
              <tr className="text-gray-500 dark:text-gray-300 border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-2">Date</th>
                <th className="text-left py-2">Category</th>
                <th className="text-left py-2">Type</th>
                <th className="text-right py-2">Amount</th>
                {role === "admin" && (
                  <th className="text-right py-2">Actions</th>
                )}
              </tr>
            </thead>

            <tbody>
              {filteredTransactions.map((t) => (
                <tr
                  key={t.id}
                  className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                >
                  <td className="py-3">
                    {new Date(t.date).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                    })}
                  </td>

                  <td className="py-3 font-medium truncate max-w-[120px]">
                    {t.category}
                  </td>

                  <td className="py-3">
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        t.type === "income"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {t.type}
                    </span>
                  </td>

                  <td
                    className={`py-3 text-right font-semibold ${
                      t.type === "income" ? "text-green-500" : "text-red-500"
                    }`}
                  >
                    ₹{t.amount.toLocaleString()}
                  </td>

                  {role === "admin" && (
                    <td className="py-3 text-right space-x-3">
                      <button
                        onClick={() => {
                          setEditData(t);
                          setOpen(true);
                        }}
                        className="text-blue-500 text-xs"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => {
                          if (window.confirm("Delete transaction?")) {
                            deleteTransaction(t.id);
                          }
                        }}
                        className="text-red-500 text-xs"
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {open && (
        <AddTransactionModal
          onClose={() => {
            setOpen(false);
            setEditData(null);
          }}
          initialData={editData}
        />
      )}
    </div>
  );
};

export default TransactionList;
