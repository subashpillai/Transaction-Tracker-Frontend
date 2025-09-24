import React, { useEffect, useState } from "react";
import axios from "axios";

const RecordList = () => {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5003/api/import")
      .then((res) => setTransactions(res.data))
      .catch((err) => console.error("Error fetching transactions:", err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Transactions ({transactions.length})</h2>
      <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th>Date</th>
            <th>Narration</th>
            <th>Chq./Ref.No.</th>
            <th>Value Date</th>
            <th>Withdrawal</th>
            <th>Deposit</th>
            <th>Closing Balance</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t, idx) => (
            <tr key={idx}>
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
      </table>
    </div>
  );
};

export default RecordList;

