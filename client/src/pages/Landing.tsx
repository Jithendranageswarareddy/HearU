import React from "react";
import { Link } from "react-router-dom";
import { Container, Navbar, Nav, Button } from "react-bootstrap";

function Landing() {
  return (
    <>
      <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
        <Container>
          <Navbar.Brand href="/">HearU</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link as={Link} to="/join">Join</Nav.Link>
              <Nav.Link as={Link} to="/dashboard">Dashboard</Nav.Link>
              <Nav.Link as={Link} to="/call/sampleRoom123">Call</Nav.Link>
            </Nav>
            <Nav>
              <Button variant="outline-light" as={Link} to="/login">
                Login
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container className="text-center" style={{ marginTop: "100px" }}>
        <h1 className="mb-3">Welcome to HearU</h1>
        <p className="mb-4">Connect generations, share memories, and make meaningful conversations.</p>
        <Button variant="primary" size="lg" as={Link} to="/join">
          Get Started
        </Button>
      </Container>
    </>
  );
}

export default Landing;
