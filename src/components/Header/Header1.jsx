// src/components/Header.jsx
import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { Globe } from 'lucide-react'; // From lucide-react
import './Header.css'; // For text-gradient

export function Header1() {
  return (
    <Navbar bg="dark" variant="dark" expand="md" className="py-3">
      <Container>
        <Navbar.Brand href="#home" className="d-flex align-items-center">
          <div className="d-flex align-items-center justify-content-center me-2 bg-primary rounded" style={{ width: '32px', height: '32px' }}>
            <Globe color="white" size={20} />
          </div>
          <span className="fs-5 fw-bold">
            Global<span className="text-gradient">Ex</span>
          </span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#home" className="mx-2">Home</Nav.Link>
            <Nav.Link href="#about" className="mx-2">About</Nav.Link>
            <Nav.Link href="#products" className="mx-2">Products</Nav.Link>
            <Nav.Link href="#contact" className="mx-2">Contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
