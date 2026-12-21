
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FiSun, FiMoon } from "react-icons/fi";

function Navbar({ darkMode, setDarkMode }) {
  return (
    <nav className="navbar custom-navbar fixed-top">
      <div className="container">

        <a className="navbar-brand logo" href="#home">
          Z<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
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
