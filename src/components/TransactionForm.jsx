import { useState } from "react";

function TransactionForm({ transactions, setTransactions }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!description.trim() || amount === "" || type === "") {
      alert("Please fill in all fields.");
      return;
    }

    const finalAmount =
      type === "expense" ? -Number(amount) : Number(amount);

    const newTransaction = {
      id: Date.now(),
      description,
      amount: finalAmount,
    };

    setTransactions([newTransaction, ...transactions]);

    setDescription("");
    setAmount("");
    setType(""); // Reset to "Select Type"
  };

  return (
    <div className="form-card">
      <h2>Add Transaction</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="e.g., Salary, Grocery, Rent"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          min="0"
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="" disabled>
            Select Type
          </option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <button type="submit">➕ Add Transaction</button>
      </form>
    </div>
  );
}

export default TransactionForm;