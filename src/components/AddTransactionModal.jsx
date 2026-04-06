import { useState, useContext, useEffect } from "react";
import { AppContext } from "../context/AppContext";

const AddTransactionModal = ({ onClose, initialData }) => {
  const { addTransaction, editTransaction } = useContext(AppContext);

  const [form, setForm] = useState({
    date: "",
    amount: "",
    category: "",
    type: "expense",
  });

  useEffect(() => {
    if (initialData) {
      setForm(initialData);
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (initialData) {
      editTransaction({
        ...form,
        amount: Number(form.amount),
      });
    } else {
      addTransaction({
        ...form,
        amount: Number(form.amount),
      });
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white dark:bg-gray-800 dark:text-white p-6 rounded-2xl w-full max-w-md shadow-lg">
        <h2 className="text-lg font-semibold mb-4">
          {initialData ? "Edit Transaction" : "Add Transaction"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="date"
            value={form.date}
            required
            className="w-full p-2 border rounded-lg bg-white dark:bg-gray-700 dark:border-gray-600"
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />

          <input
            type="number"
            value={form.amount}
            required
            className="w-full p-2 border rounded-lg bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
          />

          <input
            type="text"
            value={form.category}
            required
            className="w-full p-2 border rounded-lg bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />

          <select
            value={form.type}
            className="w-full p-2 border rounded-lg bg-white dark:bg-gray-700 dark:border-gray-600"
            onChange={(e) => setForm({ ...form, type: e.target.value })}
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm bg-gray-100 dark:bg-gray-700 rounded-lg"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-4 py-2 text-sm bg-black text-white rounded-lg"
            >
              {initialData ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTransactionModal;
