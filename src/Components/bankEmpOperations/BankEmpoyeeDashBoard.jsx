import React, { useState } from "react";
import { Container, Row, Col, Nav } from "react-bootstrap";
import {
  CheckCircleFill,
  Clipboard2CheckFill,
  ListColumnsReverse,
  CashCoin,
} from "react-bootstrap-icons";

import TransactionPage from "./TransactionsPage";
import AccountApprovals from "./Accountaprovals";
import EmployeeLoanApproval from "./LoanApproval";
import ApproveAccountDeletions from "./ApproveAccountDeletion";

function BankEmployeeDashboard() {
  const [selected, setSelected] = useState("approveCreate");

  const renderContent = () => {
    switch (selected) {
      case "approveCreate":
        return <AccountApprovals />;
      case "approveDelete":
        return <ApproveAccountDeletions />;
      case "allTransactions":
        return <TransactionPage />;
      case "inboundOutbound":
        return <EmployeeLoanApproval />;
      default:
        return <div>Select an option</div>;
    }
  };

  return (
    <Container fluid className="mt-4">
      <Row>
        <Col
          xs={12}
          md={3}
          className="p-3 mb-3 mb-md-0"
          style={{
            backgroundColor: "#2c3e50",
            minHeight: "80vh",
            borderRadius: "8px",
            color: "#ecf0f1",
          }}
        >
          <h5 className="text-center mb-4 fw-bold">Employee Dashboard</h5>
          <Nav className="flex-column">
            <Nav.Item
              onClick={() => setSelected("approveCreate")}
              className={`d-flex align-items-center px-3 py-2 mb-2 rounded ${
                selected === "approveCreate"
                  ? "bg-primary"
                  : "sidebar-nav-link"
              }`}
              style={{ cursor: "pointer" }}
            >
              <CheckCircleFill className="me-2" />
              Approve Account Creation
            </Nav.Item>

            <Nav.Item
              onClick={() => setSelected("approveDelete")}
              className={`d-flex align-items-center px-3 py-2 mb-2 rounded ${
                selected === "approveDelete"
                  ? "bg-primary"
                  : "sidebar-nav-link"
              }`}
              style={{ cursor: "pointer" }}
            >
              <Clipboard2CheckFill className="me-2" />
              Approve Account Deletion
            </Nav.Item>

            <Nav.Item
              onClick={() => setSelected("allTransactions")}
              className={`d-flex align-items-center px-3 py-2 mb-2 rounded ${
                selected === "allTransactions"
                  ? "bg-primary"
                  : "sidebar-nav-link"
              }`}
              style={{ cursor: "pointer" }}
            >
              <ListColumnsReverse className="me-2" />
              View All Transactions
            </Nav.Item>

            <Nav.Item
              onClick={() => setSelected("inboundOutbound")}
              className={`d-flex align-items-center px-3 py-2 rounded ${
                selected === "inboundOutbound"
                  ? "bg-primary"
                  : "sidebar-nav-link"
              }`}
              style={{ cursor: "pointer" }}
            >
              <CashCoin className="me-2" />
              Loan Approval
            </Nav.Item>
          </Nav>

          <style type="text/css">
            {`
              .sidebar-nav-link:hover {
                background-color: #34495e !important;
                transition: background-color 0.3s ease;
              }
              .bg-primary {
                background-color: #2980b9 !important;
              }
            `}
          </style>
        </Col>
        <Col xs={12} md={9} className="p-3">
          {renderContent()}
        </Col>
      </Row>
    </Container>
  );
}

export default BankEmployeeDashboard;
