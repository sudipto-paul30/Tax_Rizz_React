import React from "react";
import group_img_3 from "../assets/group_img_3.jpg";
import captcha_img from "../assets/captcha_img.png";

const Blog = () => {
  return (
    <section className="blog-section" id="blog">
      <div className="blog-container">
        <div className="blog_left">
          <img src={group_img_3} alt="Team meeting" />
        </div>

        <div className="blog_right">
          <h1>Request A Call Back</h1>
          <form>
            <div className="input-group">
              <input type="text" placeholder="Full Name" required />
            </div>
            <div className="input-group">
              <input type="tel" placeholder="Phone Number" required />
            </div>
            <div className="input-group">
              <input type="email" placeholder="Email Id (Optional)" />
            </div>
            <div className="input-group">
              <textarea placeholder="Message" rows="4"></textarea>
            </div>

            <div className="form-footer">
              <div className="checkbox-container">
                <input type="checkbox" required />
                <span>I accept Terms & Conditions</span>
              </div>

              <div className="captcha-box">
                <input type="checkbox" required />
                <span>I am not a robot</span>
                <img src={captcha_img} alt="captcha" />
              </div>
            </div>

            <div className="blog-view-btn-container">
              <a href="#" className="secondary-button blog-view-btn">Submit</a>
              <i className="fa-solid fa-arrow-up-long view-btn-arrow"></i>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Blog;