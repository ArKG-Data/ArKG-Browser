import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { IconBrandGithub, IconMenu2, IconX } from '@tabler/icons-react';
import logo from "../../assets/home.svg"
import "./Navbar.css"

const NAV_LINKS = [
  { to: "/queries", label: "Queries" },
  { to: "/chatbot", label: "Chatbot" },
  { to: "/map", label: "Map" },
  { to: "/graph", label: "Graph" },
  { to: "/data", label: "Data" },
  { to: "/resources", label: "Resources" },
  { to: "/news", label: "News" },
  { to: "/about", label: "About" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  const handleKeyDown = (event) => {
    if (event.key === "Escape") closeMenu();
  };

  return (
    <header className="navbar-container" onKeyDown={handleKeyDown}>
      <Link className="navbar-logo" to="/" onClick={closeMenu}>
        <img src={logo} alt="ArKG home" />
      </Link>

      <button
        type="button"
        className="navbar-toggle"
        aria-expanded={isOpen}
        aria-controls="main-navigation"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? <IconX size={28} /> : <IconMenu2 size={28} />}
      </button>

      <nav
        id="main-navigation"
        aria-label="Main"
        className={`navbar-links${isOpen ? " is-open" : ""}`}
      >
        {NAV_LINKS.map(({ to, label }) => (
          <NavLink key={to} to={to} onClick={closeMenu}>
            {label}
          </NavLink>
        ))}
      </nav>

      <a
        className="navbar-github"
        href="https://github.com/ArKG-Data/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
      >
        <IconBrandGithub size={28} />
      </a>
    </header>
  );
};


export default Navbar;
