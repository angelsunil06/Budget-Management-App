function Summary({ transactions }) {
  const income = transactions
    .filter((transaction) => transaction.amount > 0)
    .reduce((total, transaction) => total + transaction.amount, 0);

  const expense = transactions
    .filter((transaction) => transaction.amount < 0)
    .reduce((total, transaction) => total + Math.abs(transaction.amount), 0);

  return (
    <div className="summary">
      <div className="income-card">
        <h4>📈 Income</h4>
        <h2>₹{income.toLocaleString()}</h2>
      </div>

      <div className="expense-card">
        <h4>📉 Expense</h4>
        <h2>₹{expense.toLocaleString()}</h2>
      </div>
    </div>
  );
}

export default Summary;