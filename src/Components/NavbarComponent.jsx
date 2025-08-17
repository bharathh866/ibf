import React, { useEffect, useState } from "react";
import { Navbar, Container, Nav, NavDropdown } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import Blogo from "../assets/Blogo.png";
import "../Nav.css";

const Navigation = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState(null);
  const [roles, setRoles] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const syncAuth = () => {
      setIsLoggedIn(!!localStorage.getItem("accessToken"));
      try {
        setUserName(localStorage.getItem("userName") || null);

        const storedRoles = localStorage.getItem("roles");
        setRoles(storedRoles ? JSON.parse(storedRoles) : []);
      } catch {
        setUserName(null);
        setRoles([]);
      }
    };

    syncAuth();
    window.addEventListener("authChange", syncAuth);
    window.addEventListener("storage", syncAuth);

    return () => {
      window.removeEventListener("authChange", syncAuth);
      window.removeEventListener("storage", syncAuth);
    };
  }, []);

  const hasRole = (role) => roles.includes(role);

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("roles");
    localStorage.removeItem("userName");
    setIsLoggedIn(false);
    setUserName(null);
    setRoles([]);
    navigate("/login");
    window.dispatchEvent(new Event("authChange"));
  };

  const renderUserDetails = () => {
    if (userName)
      return (
        <span className="me-3 align-self-center">
          Welcome, <strong>{userName}</strong>
        </span>
      );
    return null;
  };

  return (
    <Navbar expand="lg" className="shadow-sm" style={{ width: "100%" }}>
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <img
            alt="Bank Logo"
            src={Blogo}
            width="30"
            height="30"
            className="d-inline-block align-top me-2"
          />
          <span className="fw-bold">Infinity Bank</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
        
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/" className="nav-custom">
              Home
            </Nav.Link>

    
            {hasRole("Customer") && (
              <>
                <Nav.Link as={Link} to="/customer/profile" className="nav-custom">
                  Accounts
                </Nav.Link>
                <NavDropdown title="Payments" id="payments-dropdown" className="nav-custom">
                  <NavDropdown.Item as={Link} to="/deposit">
                    Deposit
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/withdraw">
                    Withdraw
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/transfer">
                    Money Transfer
                  </NavDropdown.Item>
                </NavDropdown>
                <Nav.Link as={Link} to="/loans" className="nav-custom">
                  Loans
                </Nav.Link>
              </>
            )}

     
            {hasRole("BankEmployee") && (
              <>
                <Nav.Link as={Link} to="/employee/dashboard" className="nav-custom">
                  Employee Dashboard
                </Nav.Link>
               
                
              </>
            )}

        
            {hasRole("Admin") && (
              <>
                <Nav.Link as={Link} to="/admin/dashboard" className="nav-custom">
                  Admin Dashboard
                </Nav.Link>
                <Nav.Link as={Link} to="/manage-users" className="nav-custom">
                  Manage Users
                </Nav.Link>
      
              </>
            )}
          </Nav>

   
          <Nav className="ms-auto d-flex align-items-center">
            {!isLoggedIn ? (
              <>
                <Nav.Link as={Link} to="/login">
                  Login
                </Nav.Link>
                <Nav.Link as={Link} to="/register">
                  Register
                </Nav.Link>
              </>
            ) : (
              <>
                {renderUserDetails()}
                <Nav.Link
                  as="button"
                  onClick={handleLogout}
                  style={{
                    background: "none",
                    border: "none",
                    padding: 0,
                    cursor: "pointer",
                  }}
                >
                  Logout
                </Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;
