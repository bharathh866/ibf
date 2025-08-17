import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Withdraw() {
  const [form, setForm] = useState({
    accountNumber: "",
    amount: "",
    description: "",
  });

  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle input change for all fields
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prevForm) => ({
      ...prevForm,
      [name]: value,
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Reset messages
    setMessage(null);
    setError(null);

    // Frontend validation
    if (!form.accountNumber.trim()) {
      setError("Account Number is required.");
      return;
    }

    if (!form.amount || Number(form.amount) <= 0) {
      setError("Amount must be greater than zero.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("http://localhost:5123/api/Transaction/Withdraw", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
        body: JSON.stringify({
          accountNumber: form.accountNumber,
          amount: Number(form.amount),
          description: form.description,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(data.message || "Withdrawal successful.");
        setForm({ accountNumber: "", amount: "", description: "" });
      } else {
        setError(data.error || "An error occurred during withdrawal.");
      }
    } catch (err) {
      setError("Network error - please try again.");
    }

    setIsSubmitting(false);
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "450px" }}>
      <h3>Withdraw Funds</h3>

      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label htmlFor="accountNumber" className="form-label">
            Account Number
          </label>
          <input
            type="text"
            id="accountNumber"
            name="accountNumber"
            className="form-control"
            value={form.accountNumber}
            onChange={handleChange}
            disabled={isSubmitting}
            required
            placeholder="Enter your account number"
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
            className="form-control"
            value={form.amount}
            onChange={handleChange}
            min="0.01"
            step="0.01"
            disabled={isSubmitting}
            required
            placeholder="Enter amount to withdraw"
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
            value={form.description}
            onChange={handleChange}
            disabled={isSubmitting}
            placeholder="Add a description"
          />
        </div>

        <button type="submit" className="btn btn-primary w-100" disabled={isSubmitting}>
          {isSubmitting ? "Submitting..." : "Withdraw"}
        </button>
      </form>
    </div>
  );
}

export default Withdraw;
