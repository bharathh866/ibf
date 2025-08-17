import React, { useState, useEffect, useRef } from "react";
import Table from "react-bootstrap/Table";
import axios from "axios";

function TransactionHistory() {
  const [accounts, setAccounts] = useState([]);
  const [selectedAccountId, setSelectedAccountId] = useState("");
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [error, setError] = useState("");
  const printRef = useRef(); // <-- this is new

  const API_BASE = "http://localhost:5123";

  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const token = localStorage.getItem("accessToken");
        const res = await axios.get(`${API_BASE}/api/User/accounts`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setAccounts(res.data);
        if (res.data.length > 0) {
          setSelectedAccountId(res.data[0].accountId);
        }
      } catch (err) {
        console.error("Error fetching accounts", err);
        setError("Failed to load accounts.");
      }
    };
    fetchAccounts();
  }, []);

  const fetchTransactions = async () => {
    setError("");
    if (!selectedAccountId) {
      setError("Please select an account.");
      return;
    }
    if (!fromDate || !toDate) {
      setError("Please select both From and To dates.");
      return;
    }
    setLoading(true);
    try {
      const token = localStorage.getItem("accessToken");
      const fromParam = new Date(fromDate).toISOString().split("T")[0];
      const toParam = new Date(toDate).toISOString().split("T");
      const res = await axios.get(`${API_BASE}/api/User/my/transactions`, {
        headers: { Authorization: `Bearer ${token}` },
        params: { accountId: selectedAccountId, from: fromParam, to: toParam },
      });

      setTransactions(res.data);
    } catch (err) {
      console.error("Axios error", err);
      if (err.response) {
        setError(
          err.response.data?.message ||
            err.response.data?.error ||
            `Error ${err.response.status}: ${err.response.statusText}`
        );
      } else if (err.request) {
        setError("No response from server. Please try again later.");
      } else {
        setError(err.message || "An unexpected error occurred.");
      }
    } finally {
      setLoading(false);
    }
  };

  // Print handler
  const handlePrint = () => {
    if (!printRef.current) return;
    const content = printRef.current.innerHTML;
    const printWindow = window.open("", "", "height=700,width=900");
    printWindow.document.write(`
      <html>
        <head>
          <title>Transaction History</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 40px; }
            h2 { color: #007bff; border-bottom: 2px solid #eee; padding-bottom: 10px;}
            table { width: 100%; border-collapse: collapse;}
            th, td { border: 1px solid #bbb; padding: 8px 16px; text-align: left;}
            th { background: #f4f4f4;}
          </style>
        </head>
        <body>
          ${content}
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };

  return (
    <div className="container my-5">
      <h2 className="mb-4 text-primary border-bottom pb-2">Transaction History</h2>
      {/* Filters Card */}
      <div className="card shadow-sm p-4 mb-4">
        <h5 className="mb-3 text-secondary">Filter Transactions</h5>
        <div className="row g-3 align-items-center">
          <div className="col-sm-4">
            <label htmlFor="account-select" className="form-label fw-semibold mb-1">
              Select Account
            </label>
            <select
              id="account-select"
              className="form-select"
              value={selectedAccountId}
              onChange={(e) => setSelectedAccountId(e.target.value)}
            >
              <option value="" disabled>
                -- Select an account --
              </option>
              {accounts.map((acc) => (
                <option key={acc.accountId} value={acc.accountId}>
                  {acc.accountNumber} - {acc.accountType}
                </option>
              ))}
            </select>
          </div>
          <div className="col-sm-3">
            <label htmlFor="from-date" className="form-label fw-semibold mb-1">
              From Date
            </label>
            <input
              id="from-date"
              type="date"
              className="form-control"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
            />
          </div>
          <div className="col-sm-3">
            <label htmlFor="to-date" className="form-label fw-semibold mb-1">
              To Date
            </label>
            <input
              id="to-date"
              type="date"
              className="form-control"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
            />
          </div>
          <div className="col-sm-2 d-grid">
            <button className="btn btn-primary mt-4" onClick={fetchTransactions} disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Loading...
                </>
              ) : (
                "Load"
              )}
            </button>
          </div>
        </div>
        {error && (
          <div className="alert alert-danger mt-3" role="alert" aria-live="assertive">
            {error}
          </div>
        )}
      </div>

      {/* Transactions Table - Printable Area */}
      <div className="card shadow-sm p-4" ref={printRef}>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4>
            Statement {fromDate && toDate ? `from ${fromDate} to ${toDate}` : ""}
          </h4>
          {transactions.length > 0 && (
            <button className="btn btn-outline-secondary" onClick={handlePrint}>
              Print
            </button>
          )}
        </div>
        {transactions.length === 0 && !loading && !error && fromDate && toDate && (
          <p className="text-muted fst-italic">No transactions found for the selected dates.</p>
        )}

        {transactions.length > 0 && (
          <Table striped bordered hover responsive className="mb-0">
            <thead className="table-light">
              <tr className="fs-5">
                <th>Date</th>
                <th>Type</th>
                <th>Amount (₹)</th>
                <th>Description</th>
                <th>To Account</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((txn) => (
                <tr key={txn.transactionId} className="fs-4 fw-normal">
                  <td>{new Date(txn.transactionDate).toLocaleString()}</td>
                  <td>{txn.transactionType}</td>
                  <td className="text-end">{txn.amount.toFixed(2)}</td>
                  <td>{txn.description || "-"}</td>
                  <td className="">{txn.toAccountNumber || "-"}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </div>
    </div>
  );
}

export default TransactionHistory;
