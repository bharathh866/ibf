import React, { useEffect, useState } from "react";

const MyAccountsList = () => {
  const [accounts, setAccounts] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const res = await fetch("http://localhost:5123/api/Account/myaccounts", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        });
        if (!res.ok) {
          setError("Failed to load accounts");
          return;
        }
        const data = await res.json();
        setAccounts(data);
      } catch {
        setError("Server unavailable");
      }
    };
    fetchAccounts();
  }, []);

  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div style={{ maxWidth: 900, margin: "0 auto" }}>
      <h4>My Accounts</h4>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Account No</th>
            <th>Type</th>
            <th>Branch</th>
            <th>IFSC</th>
            <th>Balance</th>
            <th>Approved</th>
          </tr>
        </thead>
        <tbody>
          {accounts.map((a) => (
            <tr key={a.accountId}>
              <td>{a.accountNumber}</td>
              <td>{a.accountType}</td>
              <td>{a.branchName}</td>
              <td>{a.ifscCode}</td>
              <td>{a.balance}</td>
              <td>{a.isApproved ? "Yes" : "No"}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {accounts.length === 0 && <div>No accounts found.</div>}
    </div>
  );
};

export default MyAccountsList;