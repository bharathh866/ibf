import React, { useEffect, useState } from "react";
import axios from "axios";

export default function EmployeeLoanApproval() {
  const [pendingLoans, setPendingLoans] = useState([]);
  const [error, setError] = useState("");
  const token = localStorage.getItem("accessToken");

  const fetchPendingLoans = async () => {
    try {
      setError("");
      const res = await axios.get("http://localhost:5123/api/BankEmp/pending", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPendingLoans(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load pending loans");
    }
  };

  const handleApproval = async (loanId, isApproved) => {
    try {
      await axios.post(
        `http://localhost:5123/api/BankEmp/${loanId}/approve?approve=${isApproved}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchPendingLoans();
    } catch (err) {
      console.error(err);
      setError("Failed to update loan status");
    }
  };

  useEffect(() => {
    fetchPendingLoans();
  }, []);

  return (
    <div>
      <h2>Pending Loan Applications</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {pendingLoans.length === 0 ? (
        <p>No pending loans to approve</p>
      ) : (
        <table border="1" cellPadding="8" style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>Loan ID</th>
              <th>Customer ID</th>
              <th>Loan Type</th>
              <th>Amount</th>
              <th>Duration</th>
              <th>Interest Rate</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {pendingLoans.map((loan) => (
              <tr key={loan.loanId}>
                <td>{loan.loanId}</td>
                <td>{loan.userId}</td>
                <td>{loan.loanType.loanName}</td>
                <td>{loan.amount}</td>
                <td>{loan.duration} months</td>
                <td>{loan.interestRate}%</td>
                <td>
                  <button onClick={() => handleApproval(loan.loanId, true)}>Approve</button>
                  <button onClick={() => handleApproval(loan.loanId, false)} style={{ marginLeft: 8 }}>
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
