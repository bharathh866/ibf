import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import Group from '../assets/Group 33.png';

function HomePage() {
  return (
    <Container
      className="mt-5 py-5"
      fluid
      style={{
        background: "linear-gradient(135deg, #f2f6ff, #e3e7ea 80%)",
        minHeight: "100vh"
      }}
    >
      <Row className="align-items-stretch">
        <Col
          lg={6}
          md={12}
          className="mb-4 d-flex flex-column justify-content-center h-100"
        >
          <h1 className="fw-bold display-5">
            Meet the next<br />gen banking
          </h1>
          <p className="lead text-muted">
            Empowering Your Financial Journey to Infinity — Because Your Dreams Deserve Banking Without Limits
          </p>
          <div className="d-flex gap-3 mt-3">
            <Button variant="primary" size="lg">Get started</Button>
            <Button variant="outline-dark" size="lg">Contact us</Button>
          </div>
        </Col>
        <Col lg={6} md={12} className="align-items-center h-10">
          <img
            src={Group}
            alt="dashboard"
            className="rounded shadow"
            style={{
              width: "85%",
              height: "85%",
              objectFit: "contain",
              display: "block",
            }}
          />
        </Col>
      </Row>

      {/* Service Feature Cards Section without images */}
      <Row className="mt-5 mb-4 justify-content-center">
        <Col md={6} lg={3} className="mb-4">
          <div className="p-4 rounded shadow text-center" style={{ background: '#fdfcff', height: '100%' }}>
            <h5 className="fw-bold mb-3">Fast Transfer</h5>
            <p className="text-muted" style={{ fontSize: 15 }}>
              Instantly send money to saved contacts or recent payees.<br />
              One-Tap Transfer for preset amounts.
            </p>
          </div>
        </Col>
        <Col md={6} lg={3} className="mb-4">
          <div className="p-4 rounded shadow text-center" style={{ background: '#fdfcff', height: '100%' }}>
            <h5 className="fw-bold mb-3">Quick Account Opening</h5>
            <p className="text-muted" style={{ fontSize: 15 }}>
              Open savings or deposit accounts in minutes.<br />100% paperless digital KYC.
            </p>
          </div>
        </Col>
        <Col md={6} lg={3} className="mb-4">
          <div className="p-4 rounded shadow text-center" style={{ background: '#fdfcff', height: '100%' }}>
            <h5 className="fw-bold mb-3">Instant Card Issuance</h5>
            <p className="text-muted" style={{ fontSize: 15 }}>
              Get your digital debit/credit card within seconds and start transacting right away.
            </p>
          </div>
        </Col>
        <Col md={6} lg={3} className="mb-4">
          <div className="p-4 rounded shadow text-center" style={{ background: '#fdfcff', height: '100%' }}>
            <h5 className="fw-bold mb-3">24hr Support</h5>
            <p className="text-muted" style={{ fontSize: 15 }}>
              Our team is always here.<br />Reach us by chat or call—anytime, anywhere.
            </p>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default HomePage;
