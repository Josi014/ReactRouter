import React from "react";
import { NavLink, Outlet } from "react-router";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

const Menu = () => {
    return (
        <>
            <Navbar expand="lg" className="bg-body-tertiary">
                <Container>
                    <NavLink className="navbar-brand" to="/">React-Router</NavLink>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="me-auto">
                            <NavLink className="nav-link" to="/">Home</NavLink>
                            <NavDropdown title="Ações" id="basic-nav-dropdown">
                                <NavLink className="dropdown-item" to="/rotas">Rotas</NavLink>
                                <NavLink className="dropdown-item" to="/rotas/2024">
                                    Rotas com Parâmetros
                                </NavLink>
                                <NavLink className="dropdown-item" to="/sobre">Sobre...</NavLink>
                            </NavDropdown>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
            <Outlet />
        </>
    );
}

export default Menu;
