import React, { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

export default function AccountStatement({ accountId }) {
  const [fromDate, setFromDate] = useState("2025-01-01");
  const [toDate, setToDate] = useState("2025-12-31");
  const [statement, setStatement] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem("accessToken");

  const fetchStatement = async () => {
    setError("");
    setStatement(null);
    setLoading(true);

    try {
      const response = await axios.get(
        `http://localhost:5123/api/User/account-statement/${accountId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
          params: { from: fromDate, to: toDate },
        }
      );
      setStatement(response.data);
      console.log(response.data);
    } catch (err) {
      setError("Failed to load account statement. Please try again.");
      console.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container my-5">
      <h2 className="mb-4 text-center">Account Statement</h2>

      {/* Date Inputs */}
      <div className="row g-3 align-items-end mb-4">
        <div className="col-md-3">
          <label className="form-label">From</label>
          <input
            type="date"
            className="form-control"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <label className="form-label">To</label>
          <input
            type="date"
            className="form-control"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <button
            className="btn btn-primary w-100"
            onClick={fetchStatement}
            disabled={loading}
          >
            {loading ? "Loading..." : "Get Statement"}
          </button>
        </div>
      </div>

      {/* Error message */}
      {error && <div className="alert alert-danger">{error}</div>}

      {/* Loading Spinner */}
      {loading && (
        <div className="text-center my-4">
          <div className="spinner-border text-primary" role="status"></div>
          <p className="mt-2">Fetching statement...</p>
        </div>
      )}

      {/* Statement Display */}
      {statement && !loading && (
        <div>
          <div className="card p-3 mb-4 bg-light">
            <h5>
              Statement for Account #{statement.accountNumber} (
              {statement.accountType})
            </h5>
            <p>
              <strong>Period:</strong> {statement.fromDate} to {statement.toDate}
            </p>
            <p>
              <strong>Opening Balance:</strong> ₹
              {statement.openingBalance.toFixed(2)}
            </p>
            <p>
              <strong>Closing Balance:</strong> ₹
              {statement.closingBalance.toFixed(2)}
            </p>
          </div>

          {/* Transactions Table */}
          <div className="table-responsive">
            <table className="table table-striped table-bordered">
              <thead className="table-dark">
                <tr>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Amount (₹)</th>
                  <th>Description</th>
                  <th>To Account</th>
                </tr>
              </thead>
              <tbody>
                {statement.transactions.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center">
                      No transactions in this period.
                    </td>
                  </tr>
                ) : (
                  statement.transactions.map((txn) => (
                    <tr key={txn.transactionId}>
                      <td>
                        {new Date(txn.transactionDate).toLocaleDateString()}
                      </td>
                      <td>{txn.transactionType}</td>
                      <td
                        className={
                          txn.transactionType.toLowerCase() === "withdraw"
                            ? "text-danger fw-bold"
                            : "text-success fw-bold"
                        }
                      >
                        {txn.amount.toFixed(2)}
                      </td>
                      <td>{txn.description || "-"}</td>
                      <td>{txn.toAccountNumber || "-"}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
