import React, { useEffect, useState } from "react";
import { Table, Button, Spinner, Alert, Badge } from "react-bootstrap";

const ApproveAccountDeletions = () => {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [processingId, setProcessingId] = useState(null);

  useEffect(() => {
    fetchDeletionRequests();
  }, []);

  const fetchDeletionRequests = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("http://localhost:5123/api/BankEmp/PendingDeletionRequests", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      });
      if (!res.ok) throw new Error("Failed to load deletion requests.");
      const data = await res.json();
      setAccounts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const approveDeletion = async (accountId) => {
    setProcessingId(accountId);
    try {
      const res = await fetch(`http://localhost:5123/api/BankEmp/ApproveDeletion/${accountId}`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      });
      if (!res.ok) throw new Error("Approval failed.");
      await fetchDeletionRequests(); // refresh list
    } catch (err) {
      alert(err.message);
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <div className="p-4">
      <h4 className="fs-5 mb-4">Pending Account Deletion Requests</h4>

      {error && <Alert variant="danger">{error}</Alert>}

      {loading ? (
        <Spinner animation="border" />
      ) : accounts.length === 0 ? (
        <Alert variant="info">No deletion requests found.</Alert>
      ) : (
        <Table striped bordered hover responsive className="fs-6">
          <thead>
            <tr>
              <th>Account Number</th>
              <th>Account Type</th>
              <th>Balance</th>
              <th>User Name</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {accounts.map((acc) => (
              <tr key={acc.accountId}>
                <td>{acc.accountNumber}</td>
                <td>{acc.accountType}</td>
                <td>₹{acc.balance.toFixed(2)}</td>
                <td>{acc.user?.username || "—"}</td>
                <td>
                  {acc.isDeleted ? (
                    <Badge bg="danger">Deleted</Badge>
                  ) : (
                    <Badge bg="warning">Pending</Badge>
                  )}
                </td>
                <td>
                  {!acc.isDeleted ? (
                    <Button
                      variant="outline-danger"
                      size="sm"
                      disabled={processingId === acc.accountId}
                      onClick={() => approveDeletion(acc.accountId)}
                    >
                      {processingId === acc.accountId ? "Processing..." : "Approve Deletion"}
                    </Button>
                  ) : (
                    <span>—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  );
};

export default ApproveAccountDeletions;
