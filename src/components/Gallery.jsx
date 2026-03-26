import React from "react";

const Gallery = () => {
  return (
    <section className="gallery-section" id="gallery">
      <div className="gallery-container container">
        <div className="gallery-header">
          <h1 className="gallery-title">Read Our <br /> Latest Ideas</h1>
          <div className="gallery-view-btn-container">
            <a href="#" className="secondary-button gallery-view-btn">Read All</a>
            <i className="fa-solid fa-arrow-up-long gallery-view-btn-arrow"></i>
          </div>
        </div>

        <div className="gallery-list">
          <div className="gallery-item">
            <span className="date">29 Jan, 2026</span>
            <p className="gallery-title">Smart Tax Planning Strategies Every Small Business Owner Should Know</p>
            <i className="fa-solid fa-arrow-up-long gallery-view-btn-arrow"></i>
          </div>
          <div className="gallery-item">
            <span className="date">29 Jan, 2026</span>
            <p className="gallery-title">Common Accounting Mistakes That Can Cost You Big in Taxes and Financial Plans</p>
            <i className="fa-solid fa-arrow-up-long gallery-view-btn-arrow"></i>
          </div>
          <div className="gallery-item">
            <span className="date">29 Jan, 2026</span>
            <p className="gallery-title">Bookkeeping Basics: How Accurate Records Save You Money at Tax Time</p>
            <i className="fa-solid fa-arrow-up-long gallery-view-btn-arrow"></i>
          </div>
        </div>
      </div>

      <div className="container subscribe-banner">
        <h2 className="subscribe-title">Subscribe to our <br /> latest RIZZ</h2>
        <form className="subscribe-form">
          <input type="email" placeholder="Enter email" required />
          <button type="submit">Submit</button>
        </form>
      </div>
    </section>
  );
};

export default Gallery;