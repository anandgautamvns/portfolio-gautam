import Link from "next/link";
import React, { useState } from 'react';
import {
  Collapse,
  Navbar,
  NavbarToggler,
  NavbarBrand,
  Nav,
  NavItem
} from 'reactstrap';

const headerList = [
  {
    id: '1',
    url: '/',
    title: 'Home'
  },
  {
    id: '2',
    url: '/about',
    title: 'About'
  },
  {
    id: '3',
    url: '/portfolios',
    title: 'Portfolios'
  },
  {
    id: '4',
    url: '/blogs',
    title: 'Blogs'
  },
  {
    id: '5',
    url: '/cv',
    title: 'Cv'
  }
]

const BsNavLink = props => {
  const { href, title } = props;
  return (
    <Link href={href} className="nav-link port-navbar-link">{title}</Link>
  )
}

const LoginLink = () =>
  <span className="nav-link port-navbar-link clickable">Login</span>

const LogoutLink = () =>
  <span className="nav-link port-navbar-link clickable">Logout</span>

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggle = () => setIsOpen(!isOpen);
  return (
    <div>
      <Navbar
        className="port-navbar port-default absolute"
        color="transparent"
        dark
        expand="md"
      >
        <NavbarBrand href="/" className="port-navbar-brand">Filip Jerga</NavbarBrand>
        <NavbarToggler onClick={toggle} />
        <Collapse isOpen={isOpen} navbar>
          <Nav className="mr-auto" navbar>
            {headerList.map((link, index) => (
              <NavItem key={`${link.id}-${index}`} className="port-navbar-item">
                <BsNavLink href={link.url} title={link.title} />
              </NavItem>
            ))}
          </Nav>
          <Nav navbar>
            <NavItem className="port-navbar-item">
              <LoginLink />
            </NavItem>
            <NavItem className="port-navbar-item">
              <LogoutLink />
            </NavItem>
          </Nav>
        </Collapse>
      </Navbar>
    </div>
  )
}

export default Header;