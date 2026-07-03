function TransactionItem({ transaction, transactions, setTransactions }) {
  const deleteTransaction = () => {
    setTransactions(
      transactions.filter((item) => item.id !== transaction.id)
    );
  };

  const isIncome = transaction.amount > 0;

  return (
    <div
      className={`transaction-item ${
        isIncome ? "income" : "expense"
      }`}
    >
      <div className="transaction-details">
        <h4>{transaction.description}</h4>

        <p className={isIncome ? "income-amount" : "expense-amount"}>
          {isIncome ? "+" : "-"}₹
          {Math.abs(transaction.amount).toLocaleString()}
        </p>
      </div>

      <button className="delete-btn" onClick={deleteTransaction}>
        🗑 Delete
      </button>
    </div>
  );
}

export default TransactionItem;