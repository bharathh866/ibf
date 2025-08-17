import React, { useState } from "react";
import { Container, Row, Col, Nav } from "react-bootstrap";
import { HouseFill, PlusCircleFill, ListUl, FileEarmarkTextFill, XCircleFill } from 'react-bootstrap-icons';
import CreateAccountForm from "./CreateAccountForm";
import MyAccountsList from "./MyAccountsList";
import RequestAccountDeletion from "./CloseAccountrequest";
import AccountStatement from "./AccountStatement";
import TransactionHistory from "./TransactionHistory";

function ProfilePage() {
  const [selectedSection, setSelectedSection] = useState("create");

  const renderContent = () => {
    switch (selectedSection) {
      case "create":
        return (
          <div>
            <CreateAccountForm />
          </div>
        );
      case "list":
        return (
          <div>
            <MyAccountsList />
          </div>
        );
      case "accountstatement":
        return (
          <div>
            <TransactionHistory />
          </div>
        );
      case "close":
        return (
          <div>
            <RequestAccountDeletion />
          </div>
        );
      default:
        return <h3>Welcome to your dashboard</h3>;
    }
  };

  return (
    <Container fluid className="mt-4">
      <Row>
        {/* Sidebar */}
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
          <h4 className="text-center mb-4" style={{ fontWeight: "700" }}>
            Dashboard
          </h4>
          <Nav className="flex-column">
            <Nav.Item
              onClick={() => setSelectedSection("create")}
              className={`d-flex align-items-center px-3 py-2 mb-2 rounded ${
                selectedSection === "create"
                  ? "bg-primary"
                  : "sidebar-nav-link"
              }`}
              style={{ cursor: "pointer" }}
            >
              <PlusCircleFill className="me-2" />
              Create Account
            </Nav.Item>

            <Nav.Item
              onClick={() => setSelectedSection("list")}
              className={`d-flex align-items-center px-3 py-2 mb-2 rounded ${
                selectedSection === "list" ? "bg-primary" : "sidebar-nav-link"
              }`}
              style={{ cursor: "pointer" }}
            >
              <ListUl className="me-2" />
              List All Accounts
            </Nav.Item>

            <Nav.Item
              onClick={() => setSelectedSection("close")}
              className={`d-flex align-items-center px-3 py-2 mb-2 rounded ${
                selectedSection === "close" ? "bg-primary" : "sidebar-nav-link"
              }`}
              style={{ cursor: "pointer" }}
            >
              <XCircleFill className="me-2" />
              Request Account Closure
            </Nav.Item>

            <Nav.Item
              onClick={() => setSelectedSection("accountstatement")}
              className={`d-flex align-items-center px-3 py-2 rounded ${
                selectedSection === "accountstatement"
                  ? "bg-primary"
                  : "sidebar-nav-link"
              }`}
              style={{ cursor: "pointer" }}
            >
              <FileEarmarkTextFill className="me-2" />
              Account Statement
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

        {/* Main Content */}
        <Col xs={12} md={9} className="p-3">
          {renderContent()}
        </Col>
      </Row>
    </Container>
  );
}

export default ProfilePage;
