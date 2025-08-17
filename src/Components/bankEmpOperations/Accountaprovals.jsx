import React, { useEffect, useState } from "react";
import { Table, Button, Spinner, Alert, Badge } from "react-bootstrap";

const AccountApprovals = () => {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [processingId, setProcessingId] = useState(null);

  useEffect(() => {
    fetchApprovals();
  }, []);

  const fetchApprovals = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("http://localhost:5123/api/BankEmp/PendingAccounts", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      });
      if (!res.ok) throw new Error("Failed to load approvals");

      const data = await res.json();
      setAccounts(data);
      console.log(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

const handleApproveReject = async (accountId, approve) => {
  setProcessingId(accountId);
  try {
   
    const res = await fetch(
      `http://localhost:5123/api/BankEmp/Approve/${accountId}`, 
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      }
    );
console.log(accountId);
    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`Failed to update approval: ${res.status} ${res.statusText} - ${errorText}`);
    }

    // Refresh list after action
    fetchApprovals();
  } catch (err) {
    alert(err.message);
  } finally {
    setProcessingId(null);
  }
};

  return (
    <>
      <h4>Pending Account Approvals</h4>
      <Table striped bordered hover responsive className="mt-3">
        <thead>
          <tr>
            <th>Account ID</th>
            <th>Account Number</th>
            <th>User Email</th>
            <th>Account Type</th>
            <th>Balance</th>
            <th>Created On</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {accounts.map((acc) => (
            <tr key={acc.accountId}>
              <td>{acc.accountId}</td>
              <td>{acc.accountNumber}</td>
              <td>{acc.userEmail}</td>
              <td>{acc.accountType}</td>
              <td>₹{acc.balance.toFixed(2)}</td>
              <td>{new Date(acc.createdOn).toLocaleDateString()}</td>
              <td>
                <Button
                  variant="success"
                  size="sm"
                  className="me-2"
                  disabled={processingId === acc.accountId}
                  onClick={() => handleApproveReject(acc.accountId, true)}
                >
                  Approve
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  disabled={processingId === acc.accountId}
                  onClick={() => handleApproveReject(acc.accountId, false)}
                >
                  Reject
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
};

export default AccountApprovals;
