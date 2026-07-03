function Balance({ transactions }) {
  const balance = transactions.reduce(
    (total, transaction) => total + transaction.amount,
    0
  );

  return (
    <div className="balance-card">
      <h2>Total Balance</h2>
      <h3>₹{balance.toLocaleString()}</h3>
    </div>
  );
}

export default Balance;