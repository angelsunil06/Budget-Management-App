import TransactionItem from "./TransactionItem";

function TransactionList({ transactions, setTransactions }) {
  return (
    <div className="transaction-list">
      <h2 className="transaction-title">Recent Transactions</h2>

      {transactions.length === 0 ? (
        <p className="empty">No transactions added yet.</p>
      ) : (
        transactions.map((transaction) => (
          <TransactionItem
            key={transaction.id}
            transaction={transaction}
            transactions={transactions}
            setTransactions={setTransactions}
          />
        ))
      )}
    </div>
  );
}

export default TransactionList;