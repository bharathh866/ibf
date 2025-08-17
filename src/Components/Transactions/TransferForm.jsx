import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function TransferFunds() {

  const [accounts, setAccounts] = useState([]);

 
  const [form, setForm] = useState({
    fromAccountId: "",
    toAccountNumber: "",
    amount: "",
    description: "",
  });

  // UI states
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

 
  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const token = localStorage.getItem("accessToken");
        const response = await fetch("http://localhost:5123/api/Account/myaccounts", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (!response.ok) throw new Error("Failed to load accounts.");
        const data = await response.json();
        console.log(data);
        setAccounts(data);
        if (data.length > 0) {
          setForm((f) => ({ ...f, fromAccountId: data[0].accountId.toString() }));
        }
      } catch (err) {
        setError("Could not load accounts. Please refresh the page or try again later.");
      }
    };

    fetchAccounts();
  }, []);

  // Handle input and list item change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const selectFromAccount = (accountId) => {
    setForm((f) => ({ ...f, fromAccountId: accountId.toString() }));
    setMessage(null);
    setError(null);
  };

  // Submit the transfer
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    setError(null);

    if (!form.fromAccountId) {
      setError("Please select a source account.");
      return;
    }
    if (!form.toAccountNumber.trim()) {
      setError("Destination account number is required.");
      return;
    }
    if (!form.amount || Number(form.amount) <= 0) {
      setError("Amount must be greater than zero.");
      return;
    }

    setIsSubmitting(true);

    try {
      const token = localStorage.getItem("accessToken");
      const response = await fetch("http://localhost:5123/api/Transaction/transfer", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          fromAccountId: Number(form.fromAccountId),
          toAccountNumber: form.toAccountNumber,
          amount: Number(form.amount),
          description: form.description,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(data.message || "Transfer successful.");
        setForm((prev) => ({
          ...prev,
          toAccountNumber: "",
          amount: "",
          description: "",
        }));
      } else {
        setError(data.error || "An error occurred during the transfer.");
      }
    } catch {
      setError("Network error - please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">Money Transfer</h2>
      <div className="row">
        {/* Left: Accounts list */}
        <div className="col-md-5">
          <div className="card shadow-sm mb-4">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">Your Accounts</h5>
            </div>
            <ul
              className="list-group list-group-flush"
              style={{ maxHeight: "350px", overflowY: "auto" }}
              role="listbox"
            >
              {accounts.length === 0 && (
                <li className="list-group-item text-center">No accounts found.</li>
              )}
              {accounts.map((acc) => (
                <li
                  key={acc.accountId}
                  role="option"
                  aria-selected={form.fromAccountId === acc.accountId.toString()}
                  className={`list-group-item d-flex justify-content-between align-items-center ${
                    form.fromAccountId === acc.accountId.toString() ? "active text-white" : ""
                  }`}
                  onClick={() => selectFromAccount(acc.accountId)}
                  style={{ cursor: "pointer" }}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      selectFromAccount(acc.accountId);
                      e.preventDefault();
                    }
                  }}
                >
                  <div>
                    <strong>{acc.accountNumber}</strong> <br />
                    <small>{acc.accountType}</small>
                  </div>
                  <span>₹{Number(acc.balance).toFixed(2)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: Transfer form */}
        <div className="col-md-7">
          <div className="card shadow-sm">
            <div className="card-header bg-secondary text-white">
              <h5 className="mb-0">Transfer Details</h5>
            </div>
            <div className="card-body">
              {message && <div className="alert alert-success">{message}</div>}
              {error && <div className="alert alert-danger">{error}</div>}
              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                  <label htmlFor="toAccountNumber" className="form-label">
                    To Account Number
                  </label>
                  <input
                    type="text"
                    id="toAccountNumber"
                    name="toAccountNumber"
                    className="form-control"
                    placeholder="Enter recipient's account number"
                    value={form.toAccountNumber}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="amount" className="form-label">
                    Amount
                  </label>
                  <input
                    type="number"
                    id="amount"
                    name="amount"
                    min="0.01"
                    step="0.01"
                    className="form-control"
                    placeholder="Enter amount to transfer"
                    value={form.amount}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="description" className="form-label">
                    Description (optional)
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows="3"
                    className="form-control"
                    placeholder="Add a description"
                    value={form.description}
                    onChange={handleChange}
                    disabled={isSubmitting}
                  />
                </div>

                <button type="submit" className="btn btn-primary w-100" disabled={isSubmitting}>
                  {isSubmitting ? "Transferring..." : "Transfer"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TransferFunds;
