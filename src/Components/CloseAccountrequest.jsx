import React, { useEffect, useState } from "react";
import {
  Table,
  Button,
  Spinner,
  Alert,
  Badge,
  Card,
  Container,
  Row,
  Col,
} from "react-bootstrap";

const RequestAccountDeletion = () => {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [processingId, setProcessingId] = useState(null);

  useEffect(() => {
    fetchAccounts();
  }, []);

  const fetchAccounts = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("http://localhost:5123/api/Account/myaccounts", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      });
      if (!res.ok) throw new Error("Failed to load accounts");
      const data = await res.json();
      setAccounts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const requestDeletion = async (accountId) => {
    setProcessingId(accountId);
    try {
      const res = await fetch(
        `http://localhost:5123/api/User/RequestDeletion/${accountId}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        }
      );
      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(
          `Failed: ${res.status} ${res.statusText} - ${errorText}`
        );
      }
      await fetchAccounts(); // Refresh state
    } catch (err) {
      alert(err.message);
    } finally {
      setProcessingId(null);
    }
  };

  const renderStatusBadge = (acc) => {
    if (acc.isDeleted) return <Badge bg="danger">Deleted</Badge>;
    if (acc.isDeleteRequested)
      return <Badge bg="warning text-dark">Deletion Requested</Badge>;
    return <Badge bg="success fs-6">Active</Badge>;
  };

  return (
    <Container className="mt-4">
      <Row className="justify-content-center ">
        <Col md={10}>
          <Card className="shadow-lg border-0">
            <Card.Body>
              <h3 className="mb-4 text-center text-primary fw-italic">
                My Bank Accounts
              </h3>

              {error && <Alert variant="danger">{error}</Alert>}

              {loading ? (
                <div className="d-flex justify-content-center py-4">
                  <Spinner animation="border" variant="primary" />
                </div>
              ) : (
                <Table striped hover responsive className="align-middle">
                  <thead className="table-primary">
                    <tr>
                      <th>Account Number</th>
                      <th>Type</th>
                      <th>Balance</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {accounts.map((acc) => (
                      <tr key={acc.accountId}>
                        <td className="fw-semibold fs-5">{acc.accountNumber}</td>
                        <td className="fs-5">{acc.accountType}</td>
                        <td className="fs-5">₹{acc.balance.toFixed(2)}</td>
                        <td>{renderStatusBadge(acc)}</td>
                        <td>
                          {!acc.isDeleteRequested && !acc.isDeleted ? (
                            <Button
                              variant="outline-danger"
                              size="sm"
                              disabled={processingId === acc.accountId}
                              onClick={() => requestDeletion(acc.accountId)}
                            >
                              {processingId === acc.accountId ? (
                                <Spinner
                                  as="span"
                                  animation="border"
                                  size="sm"
                                  role="status"
                                  aria-hidden="true"
                                />
                              ) : (
                                "Request Deletion"
                              )}
                            </Button>
                          ) : (
                            <span className="text-muted">—</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default RequestAccountDeletion;
