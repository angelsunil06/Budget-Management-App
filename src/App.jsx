import { useState } from "react";
import "./App.css";
import Balance from "./components/Balance";
import Summary from "./components/Summary";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";

function App() {
  const [transactions, setTransactions] = useState([]);

  return (
    <div className="app">
      <h1>💰 Budget Management</h1>

      <Balance transactions={transactions} />

      <Summary transactions={transactions} />

      <TransactionForm
        transactions={transactions}
        setTransactions={setTransactions}
      />

      <TransactionList
        transactions={transactions}
        setTransactions={setTransactions}
      />
    </div>
  );
}

export default App;