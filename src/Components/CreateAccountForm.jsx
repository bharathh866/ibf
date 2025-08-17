import React, { useState } from "react";

const IFSC_CODES = [
  { branch: "Chennai", ifsc: "IFB0001234" },
  { branch: "Coimbatore", ifsc: "IFB0005678" },
  { branch: "Madurai", ifsc: "IFB0009101" },
  { branch: "Salem", ifsc: "IFB0001121" },
  { branch: "Tiruchirappalli", ifsc: "IFB0001345" },
  { branch: "Erode", ifsc: "IFB0001678" },
  { branch: "Tirunelveli", ifsc: "IFB0001567" }
];

const TAMIL_NADU_BRANCHES = IFSC_CODES.map(item => item.branch);

const CreateAccountForm = () => {
  const [formData, setFormData] = useState({
    branchArea: "",
    ifscCode: "",
    accountType: ""
  });
  
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === "branchArea") {
      // Auto-fill IFSC based on selected branch
      const selectedIfsc = IFSC_CODES.find(item => item.branch === value)?.ifsc || "";
      setFormData(prev => ({ ...prev, ifscCode: selectedIfsc }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5123/api/Account/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`
        },
        body: JSON.stringify({
          branchName: formData.branchArea,
          ifscCode: formData.ifscCode,
          accountType: formData.accountType
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        setError(err.message || "Failed to create account");
        setLoading(false);
        return;
      }

      const data = await res.json();
      setSuccessMsg(`Account created! Account No: ${data.accountNumber}`);

      // Reset form but keep branch & IFSC pre-filled if you want:
      setFormData({
        branchArea: "",
        ifscCode: "",
        accountType: ""
      });
    } catch (err) {
      setError("Server unavailable, try again later.");
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 350, margin: "0 auto" }}>
      <h4>Create New Account</h4>
      {error && <div className="alert alert-danger">{error}</div>}
      {successMsg && <div className="alert alert-success">{successMsg}</div>}

      {/* Branch Area */}
      <div className="mb-3">
        <label>Branch </label>
        <select
          name="branchArea"
          className="form-control"
          value={formData.branchArea}
          onChange={handleChange}
          required
        >
          <option value="">Select branch area</option>
          {TAMIL_NADU_BRANCHES.map((branch) => (
            <option key={branch} value={branch}>{branch}</option>
          ))}
        </select>
      </div>

      {/* IFSC Code (auto-filled from branch selection) */}
      <div className="mb-3">
        <label>IFSC Code</label>
        <input
          type="text"
          name="ifscCode"
          value={formData.ifscCode}
          readOnly
          className="form-control"
          placeholder="IFSC code auto-filled"
          required
        />
      </div>

      {/* Account Type */}
      <div className="mb-3">
        <label>Account Type</label>
        <select
          name="accountType"
          className="form-control"
          value={formData.accountType}
          onChange={handleChange}
          required
        >
          <option value="">Select type</option>
          <option value="Savings">Savings</option>
          <option value="Current">Current</option>
        </select>
      </div>

      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? "Creating..." : "Create Account"}
      </button>
    </form>
  );
};

export default CreateAccountForm;
