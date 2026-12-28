
import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiSun, FiMoon } from "react-icons/fi";
import { FiMenu, FiX } from "react-icons/fi";

function Navbar({ darkMode, setDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const handleNavigation = (section) => {
    setMenuOpen(false);

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(section)?.scrollIntoView({
          behavior: "smooth"
        });
      }, 100);
    } else {
      document.getElementById(section)?.scrollIntoView({
        behavior: "smooth"
      });
    }
  };

  return (
    <nav className="navbar navbar-expand-lg custom-navbar fixed-top">
      <div className="container">

        {/* Logo */}
        <Link
          className="navbar-brand logo"
          to="/"
          onClick={() => setMenuOpen(false)}
        >
          Z<span>.</span>
        </Link>

        {/* Mobile Menu Button */}
        <div className="d-flex align-items-center gap-2 ms-auto d-lg-none">

          <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle dark mode"
          >
            {darkMode ? <FiSun /> : <FiMoon />}
          </button>

          <button
            className="navbar-toggler custom-toggler"
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>

        </div>

        {/* Navigation */}
        <div
          className={`collapse navbar-collapse ${
            menuOpen ? "show" : ""
          }`}
        >

          <ul className="navbar-nav mx-auto align-items-lg-center">

            {["Home", "About", "Skills", "Projects", "Contact"].map(
              (item) => (
                <li className="nav-item" key={item}>
                  <button
                    className="nav-link"
                    onClick={() =>
                      handleNavigation(item.toLowerCase())
                    }
                  >
                    {item}
                  </button>
                </li>
              )
            )}

          </ul>

          {/* Desktop Theme Button */}
          <div className="d-none d-lg-block">
            <button
              className="theme-toggle"
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle dark mode"
            >
              {darkMode ? <FiSun /> : <FiMoon />}
            </button>
          </div>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;
