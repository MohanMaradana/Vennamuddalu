import React from 'react';

const Testimonials = () => {
  return (
    <section className="testimonials">
      <h2>Customer Reviews</h2>

      <div className="review-container">
        <div className="review">
          <p>"Best mango pickle I ever tasted!"</p>
          <h4>- Ramesh</h4>
        </div>

        <div className="review">
          <p>"Feels exactly like homemade village pickles."</p>
          <h4>- Kavya</h4>
        </div>

        <div className="review">
          <p>"Amazing packaging and spicy flavors."</p>
          <h4>- Suresh</h4>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;