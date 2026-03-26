import React from "react";
import comp_img from "../assets/comp_img.png";

const Footer = () => {
  return (
    <>
      <footer id="contact">
        <div className="container flex footer-container">
          <div className="company_container">
            <a href="#" className="company-logo">
              <img src="https://taxrizz.com.au/wp-content/uploads/2024/03/tax-rizz-svg-01-01-1-1.svg" alt="Company logo" />
            </a>
            <img src={comp_img} alt="Company images" />
          </div>

          <div className="link-column flex">
            <h3>Our Virtual Offices</h3>
            <a href="#" className="footer-link">Clyde North VIC 3978</a>
            <a href="#" className="footer-link">Seaford VIC 3198</a>
            <a href="#" className="footer-link">Bentleigh East VIC 3165</a>
            <a href="#" className="footer-link">Berwick VIC 3806</a>
          </div>
          <div className="link-column flex">
            <h3>Quick Links</h3>
            <a href="#" className="footer-link">About</a>
            <a href="#" className="footer-link">Services</a>
            <a href="#" className="footer-link">Contact</a>
            <a href="#" className="footer-link">Tax Rizz</a>
            <a href="#" className="footer-link">Industries</a>
          </div>
          <div className="link-column flex">
            <h3>Contact</h3>
            <div>
              <i className="fa-solid fa-phone"></i>
              <a href="#" className="footer-link">(03) 8789 9786</a>
            </div>
            <div>
              <i className="fa-regular fa-envelope"></i>
              <a href="#" className="footer-link">admin@taxrizz.com.au</a>
            </div>
            <div>
              <i className="fa-regular fa-clock"></i>
              <a href="#" className="footer-link">Mon - Fri: 9 AM to 5:30 PM</a>
            </div>
            <div>
              <i className="fa-solid fa-location-dot"></i>
              <a href="#" className="footer-link">Suite 6, 463 Main Street, <br /> Mordialloc, VIC 3195</a>
            </div>
          </div>
        </div>
      </footer>

      <div className="subfooter">
        <div className="container subfooter-container">
          <div className="subfooter-link-container">
            <a className="hover-link" href="#">Privacy Policy</a>
            <span>||</span>
            <a className="hover-link" href="#">Terms & Conditions</a>
          </div>
          <div className="subfooter-img-container">
            <p>copy right @Mars Accounting Services Pty Ltd T/A Tax Rizz</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;