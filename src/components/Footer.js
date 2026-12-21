
import React from "react";
import { FiArrowUp } from "react-icons/fi";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">

          <a href="#home" className="footer-logo">
            Z<span>.</span>
          </a>

         

          <a href="#home" className="back-to-top">
            Back to Top <FiArrowUp />
          </a>

        </div>

        <div className="footer-bottom">
          <span>© 2026 Zainab Abou Zeid. All rights reserved.</span>
          <span>Designed & Developed by Zainab Abou Zeid.</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
