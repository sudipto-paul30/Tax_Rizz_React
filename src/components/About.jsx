import React from "react";
import people_1 from "../assets/people-1.png";
import people_2 from "../assets/people-2.png";
import people_3 from "../assets/people-3.png";
import people_4 from "../assets/people-4.png";

const About = () => {
  return (
    <section class="about-section" id="about">
      <div class="container about-container flex">
        <div class="about-left">
          <div class="about-written">
            <h1>About Us</h1>
            <p>
              Tax Rizz is a chartered accounting firm that understands the complexities of tax laws and financial regulations. With a team of experienced professionals and a commitment to excellence, we offer a comprehensive range of services to our clients and make it personalized to meet all their tax and accounting needs.
            </p>
            <h3>Who is behind TaxRirz</h3>
          </div>
          <div class="about-property">
            <div>
              <h3>Jhon Doe</h3>
              <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum.</p>
            </div>
            <div>
              <h3>Jhon Doe</h3>
              <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum.</p>
            </div>
          </div>
          <div class="view-btn-container">
            <a href="#" class="secondary-button service-view-btn">Read More</a>
            <i class="fa-solid fa-arrow-up-long view-btn-arrow"></i>
          </div>
        </div>

        <div class="about-right collage-wrapper">
          <div class="collage-col col-side">
            <img src={people_4} alt="Team photo" class="img-left" />
          </div>

          <div class="collage-col col-center">
            <img src={people_1} alt="Award ceremony" class="img-up" />
            <img src={people_3} alt="Working at desk" class="img-down" />
            
          </div>
            
          <div class="collage-col col-side">
            <img src={people_2} alt="Team meeting" class="img-right" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;