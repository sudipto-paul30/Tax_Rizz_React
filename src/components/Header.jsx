import React from "react";
import heroImg from "../assets/group_img.jpg";

const Header = () => {
  return (
    <header id="home" className="home-section">
      <div className="container header-section flex">
        <div className="header-left">
          <h1>Trusted accounting service for primary producers with verified results.</h1>
          <p>
            At Tax Rizz, we specialize in providing comprehensive solutions tailored to meet the unique accounting needs of businesses across various industries.
          </p>
          <div>
            <a href="#" className="secondary-button get-started-btn">Get Started</a>
            <i className="fa-solid fa-arrow-up-long arrow1"></i>
          </div>
        </div>
        <div className="header-right">
          <img src={heroImg} alt="hero image" />
          <i className="fa-solid fa-arrow-up-long arrow2"></i>
        </div>
      </div>
    </header>
  );
};

export default Header;