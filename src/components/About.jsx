import React from 'react';

const About = () => {
  return (
    <section className="about">
      <div className="about-image">
        <img src="/images/about.jpg" alt="About" />
      </div>

      <div className="about-content">
        <h2>About Us</h2>

        <p>
          We deliver authentic homemade pickles prepared using traditional recipes
          with natural ingredients and rich Indian spices.
        </p>

        <button>Learn More</button>
      </div>
    </section>
  );
};

export default About;