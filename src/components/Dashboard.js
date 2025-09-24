import React, { useEffect, useState } from "react";
import axios from "axios";

const Dashboard = () => {
  const [summary, setSummary] = useState({});
  // const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    // Fetch summary
    axios.get("http://localhost:5003/api/summary")
      .then(res => setSummary(res.data))
      .catch(err => console.error(err));

    // Fetch transactions
    // axios.get("http://localhost:5003/api/import")
    //   .then(res => setTransactions(res.data))
    //   .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Summary</h2>
      <div style={{ display: "flex", gap: "20px" }}>
        <div>Total Income: {summary.totalIncome}</div>
        <div>Total Expense: {summary.totalExpense}</div>
        <div>Closing Balance: {summary.closingBalance}</div>
        <div>Transactions This Month: {summary.transactionsThisMonth}</div>
      </div>

      {/* <h2>Transactions</h2>
      <table border="1">
        <thead>
          <tr>
            <th>Date</th>
            <th>Narration</th>
            <th>Chq/Ref</th>
            <th>Value Date</th>
            <th>Withdrawal</th>
            <th>Deposit</th>
            <th>Balance</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t, index) => (
            <tr key={index}>
              <td>{t.date}</td>
              <td>{t.narration}</td>
              <td>{t.chqRefNo}</td>
              <td>{t.valueDate}</td>
              <td>{t.withdrawal}</td>
              <td>{t.deposit}</td>
              <td>{t.balance}</td>
            </tr>
          ))}
        </tbody>
      </table> */}
    </div>
  );
};

export default Dashboard;
