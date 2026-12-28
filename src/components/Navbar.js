
import React from "react";
import { FiSun, FiMoon } from "react-icons/fi";

function Navbar({ darkMode, setDarkMode }) {
  return (
    <nav className="navbar custom-navbar fixed-top">
      <div className="container">

        <a className="navbar-brand logo" href="/zainab-s-portfoliot/#home">
          Z<span>.</span>
        </a>

        <div className="nav-links">
          <a href="/zainab-s-portfoliot/#home">Home</a>
          <a href="/zainab-s-portfoliot/#about">About</a>
          <a href="/zainab-s-portfoliot/#skills">Skills</a>
          <a href="/zainab-s-portfoliot/#projects">Projects</a>
          <a href="/zainab-s-portfoliot/#contact">Contact</a>
        </div>

        <button
          className="theme-toggle"
          onClick={() => setDarkMode(!darkMode)}
          aria-label="Toggle dark mode"
        >
          {darkMode ? <FiSun /> : <FiMoon />}
        </button>

      </div>
    </nav>
  );
}

export default Navbar;
