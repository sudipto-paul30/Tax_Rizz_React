import React from "react";

const Navbar = () => {
  return (
    <nav className="nav-section">
      <div className="container main-nav flex">
        <a href="#" className="company-logo">
          <img src="https://taxrizz.com.au/wp-content/uploads/2024/03/tax-rizz-svg-01-01-1-1.svg" alt="Company logo" />
        </a>
        <div className="nav-links" id="nav-links">
          <ul className="flex">
            <li><a href="#home" className="hover-link">Home</a></li>
            <li><a href="#about" className="hover-link">About</a></li>
            <li><a href="#services" className="hover-link">Services</a></li>
            <li><a href="#industries" className="hover-link">Industries</a></li>
            <li><a href="#gallery" className="hover-link">Gallery</a></li>
            <li><a href="#blog" className="hover-link">Blog</a></li>
            <li><a href="#contact" className="hover-link">Contact</a></li>
            <li><a href="#" className="hover-link primary-button">Lodge My Tax Return</a></li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;