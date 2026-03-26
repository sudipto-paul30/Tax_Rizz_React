import React from "react";

const Industries = () => {
  return (
    <section className="industries-sections" id="industries">
      <div className="container">
        <h1>Industries We Serve</h1>

        <div className="toggle-section">
          <input type="checkbox" id="toggle" className="toggle-input" />
        
          <label htmlFor="toggle" className="toggle-container">
            <div className="toggle-slider"></div>
            <span className="toggle-label label-left">Agribusiness</span>
            <span className="toggle-label label-right">Others</span>
          </label>
        </div>

        <div className="small-bold-text companies-header">
          <h4>We didn't stumble into agricultural accounting - we chose it, we've built our practice around something more fundamental: the people who feed us.</h4>
          <p>
            With over 8 years of experience working exclusively with horticulture farmers and livestock producers across New South Wales (NSW), Queensland and Victoria, <br />
            we understand the rhythm of farm life.
          </p>
        </div>

        <div className="view-btn-container">
          <a href="#" className="secondary-button view-btn">View More</a>
          <i className="fa-solid fa-arrow-up-long view-btn-arrow"></i>
        </div>

      </div>
    </section>
  );
};

export default Industries;