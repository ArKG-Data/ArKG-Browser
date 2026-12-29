import { Link } from 'react-router-dom';
import { IconBrandGithub } from '@tabler/icons-react';
import logo from "../../assets/home.svg"
import "./Navbar.css"

const Navbar = () => {

  return (
    <div className="navbar-container">

        <div className="logo">
          <Link style={{paddingLeft: "6px"}} to="/">
            <img src={logo}></img>
          </Link>
        </div>
        <Link to="/news">News</Link>
        <Link to="/queries">Queries</Link>
        <Link to="/chatbot">Chatbot</Link>
        <Link to="/map">Map</Link>
        <Link to="/graph">Graph</Link>
        <Link to="/data">Data</Link>
        <Link to="/resources">Resources</Link>
        <Link to="/about">About</Link>
        <a
          href="https://github.com/ArKG-Data/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          style={{ marginLeft: "auto", display: "flex", alignItems: "center" }}
        >
          <IconBrandGithub size={28} />
        </a>
    </div>
  );
};


export default Navbar;
