import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Button, Modal, Form, Alert, Spinner } from "react-bootstrap";
import axios from "axios";

import carLoanImg from "../../assets/car.webp";
import homeLoanImg from "../../assets/home.jpg";
import personalLoanImg from "../../assets/personal.jpeg";

export default function LoanPage() {
  const [loanTypes, setLoanTypes] = useState([]);
  const [myLoans, setMyLoans] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedLoanType, setSelectedLoanType] = useState(null);
  const [amount, setAmount] = useState("");
  const [purpose, setPurpose] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("accessToken");

  /** Helper to get image based on loan name */
  function getLoanImage(loanName) {
    if (!loanName) return null;
    const name = loanName.toLowerCase();
    if (name.includes("car")) return carLoanImg;
    if (name.includes("home")) return homeLoanImg;
    if (name.includes("personal")) return personalLoanImg;
    return null;
  }

  /** Fetch loan types API call */
  const fetchLoanTypes = async () => {
    try {
      setError("");
      const res = await axios.get("http://localhost:5123/api/Loan/types", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setLoanTypes(res.data || []);
    } catch (err) {
      console.error("Error fetching loan types:", err);
      if (err.response?.status === 401) {
        setError("Your session has expired. Please login again.");
      } else {
        setError("Failed to load loan types.");
      }
    }
  };

  /** Fetch My Loans */
  const fetchMyLoans = async () => {
    try {
      const res = await axios.get("http://localhost:5123/api/Loan/my", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMyLoans(res.data || []);
    } catch (err) {
      console.error("Error fetching my loans:", err);
      setError("Failed to load your loans.");
    }
  };

  /** Handle clicking on Apply Now */
  const handleApplyClick = (loanType) => {
    setSelectedLoanType(loanType);
    setAmount("");
    setPurpose("");
    setShowModal(true);
    setMessage("");
    setError("");
  };

  /** Submit application */
  const handleSubmitApplication = async (e) => {
    e.preventDefault();

    if (!token) {
      setError("You must be logged in to apply for a loan.");
      return;
    }

    const payload = {
      loanTypeId: selectedLoanType.loanTypeId,
      amount: parseFloat(amount),
      purpose,
    };

    try {
      setLoading(true);
      setError("");
      await axios.post("http://localhost:5123/api/Loan/apply", payload, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage("Loan application submitted successfully!");
      setShowModal(false);
      fetchMyLoans();
    } catch (err) {
      console.error("Error applying for loan:", err);
      setError("Failed to submit loan application.");
    } finally {
      setLoading(false);
    }
  };

  /** Auto-fetch data if token exists */
  useEffect(() => {
    if (!token) {
      setError("You are not logged in. Please login first.");
      return;
    }

    fetchLoanTypes();
    fetchMyLoans();
  }, [token]);

  return (
    <Container className="my-4">
      <h2 className="mb-4 text-center"> Loan Products</h2>
      {error && <Alert variant="danger">{error}</Alert>}
      {message && <Alert variant="success">{message}</Alert>}

      <Row>
        {loanTypes.length > 0 ? (
          loanTypes.map((lt) => (
            <Col md={4} key={lt.loanTypeId} className="mb-4">
              <Card>
                {getLoanImage(lt.loanName) && (
                  <Card.Img
                    variant="top"
                    src={getLoanImage(lt.loanName)}
                    alt={`${lt.loanName} image`}
                    style={{ height: "300px", objectFit: "cover" }}
                  />
                )}
                <Card.Body>
                  <Card.Title>{lt.loanName}</Card.Title>
                  <Card.Text>
                    <strong>Interest Rate:</strong> {lt.interestRate}% <br />
                    <strong>Tenure:</strong> {lt.tenureInMonths} months
                  </Card.Text>
                  <Button variant="primary" onClick={() => handleApplyClick(lt)}>
                    Apply Now
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))
        ) : (
          <Col>
            <Alert variant="warning">No loan types available.</Alert>
          </Col>
        )}
      </Row>

      <hr className="my-5" />

      <h2 className="mb-4 text-center">My Loans</h2>
      {myLoans.length === 0 ? (
        <Alert variant="info">You have not availed any loans yet.</Alert>
      ) : (
        <Row>
          {myLoans.map((loan) => (
            <Col md={4} key={loan.loanId} className="mb-4">
              <Card>
                {getLoanImage(loan.loanName) && (
                  <Card.Img
                    variant="top"
                    src={getLoanImage(loan.loanName)}
                    alt={`${loan.loanName} image`}
                    style={{ height: "300px", objectFit: "cover" }}
                  />
                )}
                <Card.Body>
                  <Card.Title>{loan.loanName}</Card.Title>
                  <Card.Text>
                    <strong>Amount:</strong> ₹{loan.amount} <br />
                    <strong>Interest Rate:</strong> {loan.interestRate}% <br />
                    <strong>Duration:</strong> {loan.duration} months <br />
                    <strong>Status:</strong> {loan.status} <br />
                    <small>Applied on: {new Date(loan.createdOn).toLocaleDateString()}</small>
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}

      {/* Apply Loan Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Apply for {selectedLoanType?.loanName}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmitApplication}>
            <Form.Group className="mb-3">
              <Form.Label>Amount</Form.Label>
              <Form.Control
                type="number"
                required
                min="1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Purpose</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                required
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
              />
            </Form.Group>
            <div className="d-flex justify-content-end">
              <Button variant="secondary" className="me-2" onClick={() => setShowModal(false)}>
                Cancel
              </Button>
              <Button variant="primary" type="submit" disabled={loading}>
                {loading ? <Spinner animation="border" size="sm" /> : "Submit Application"}
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
}
