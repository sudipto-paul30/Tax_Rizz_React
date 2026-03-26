import React from "react";
import group_img_2 from "../assets/group_img_2.jpg";

const Services = () => {
  return (
    <section className="services-section" id="services">
      <div className="container services-header">
        <div className="services-header-upper">
          <h1>Our Services</h1>
          <div className="view-btn-container">
            <a href="#" className="secondary-button service-view-btn">View All Services</a>
            <i className="fa-solid fa-arrow-up-long service-view-btn-arrow"></i>
          </div>
        </div>
        <p>With our expertise, we offer a range of services to support your business growth and success</p>
      </div>

      <div className="container flex services-container">
        <div className="services-left">
          <img src={group_img_2} alt="Our services team" />
        </div>
        <div className="services-right">
          <div className="service-grid">
            <div className="grid-item">
              <div className="icon-wrapper">
                <i className="fa-regular fa-file"></i>
              </div>
              <h3>Accounting & Tax</h3>
              <p>Personalized tax and accounting solutions to maximize your resources and keep you compliant.</p>
            </div>
            <div className="grid-item">
              <div className="icon-wrapper">
                <i className="fa-solid fa-list-ul"></i>
              </div>
              <h3>ASIC Compliance</h3>
              <p>We help businesses stay ASIC-compliant and meet corporate governance requirements.</p>
            </div>
            <div className="grid-item">
              <div className="icon-wrapper">
                <i className="fa-solid fa-briefcase"></i>
              </div>
              <h3>Business Structuring</h3>
              <p>We help businesses choose the right structure for tax efficiency and asset protection.</p>
            </div>
            <div className="grid-item">
              <div className="icon-wrapper">
                <div className="aud-icon">A$</div>
              </div>
              <h3>Bookkeeping & Payroll</h3>
              <p>We handle your bookkeeping, payroll, and compliance so you can grow your business.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;