import React from "react";
import user1 from "../assets/user1.png";
import user2 from "../assets/user2.png";
import user3 from "../assets/admin.png";
import "./TestimonialComponent.css";

const TestimonialComponent = () => {
  return (
    <section className="testimonial-section py-5">
      <div className="container">
        <h2 className="text-center fw-semibold mb-4 text-green">What Our Customers Say</h2>

        <div id="testimonialCarousel" className="carousel slide" data-bs-ride="carousel" data-bs-interval="4000">
          
          {/* Slider Indicators */}
          <div className="carousel-indicators">
            <button type="button" data-bs-target="#testimonialCarousel" data-bs-slide-to="0" className="active"></button>
            <button type="button" data-bs-target="#testimonialCarousel" data-bs-slide-to="1"></button>
            <button type="button" data-bs-target="#testimonialCarousel" data-bs-slide-to="2"></button>
              <button type="button" data-bs-target="#testimonialCarousel" data-bs-slide-to="3"></button> 

          </div>

          {/* Slides */}
          <div className="carousel-inner">

            <div className="carousel-item active">
              <div className="testimonial-card mx-auto text-center">
                <img src={user1} alt="Customer" className="testimonial-img" />
                <p className="testimonial-text mt-3">
                    “Amrutam products have completely transformed my skincare routine.
                    I struggled for years with dullness and uneven texture, but within a few weeks I began noticing real improvements.
                    The ingredients feel pure, gentle, and genuinely Ayurvedic.
                    There’s no artificial fragrance or heaviness—just clean nourishment.
                    I finally feel confident and comfortable in my natural skin again.”
                </p>
                <h5 className="testimonial-name">Priya Sharma</h5>
              </div>
            </div>

            <div className="carousel-item">
              <div className="testimonial-card mx-auto text-center">
                <img src={user2} alt="Customer" className="testimonial-img" />
                <p className="testimonial-text mt-3">
                  “The quality of Amrutam products is truly unmatched.
                    Every formula feels thoughtfully made and crafted with care.
                    I love how each product smells fresh, earthy, and completely natural.
                    My hair and skin feel healthier than ever before.
                    It’s rare to find a brand that combines tradition with such modern effectiveness.”
                </p>
                <h5 className="testimonial-name">Rohan Verma</h5>
              </div>
            </div>

            <div className="carousel-item">
              <div className="testimonial-card mx-auto text-center">
                <img src={user3} alt="Customer" className="testimonial-img" />
                <p className="testimonial-text mt-3">
                  “My wellness journey shifted after I started using Amrutam.
                    The products are easy to use yet deeply effective, staying true to Ayurvedic principles.
                    I feel calmer, more balanced, and more connected to myself.
                    Their solutions are simple, holistic, and genuinely work.
                    Ayurveda finally feels practical and accessible to me.”
                </p>
                <h5 className="testimonial-name">Neha Kapoor</h5>
              </div>
            </div>

            <div className="carousel-item">
              <div className="testimonial-card mx-auto text-center">
                <img src={user1} alt="Customer" className="testimonial-img" />
                <p className="testimonial-text mt-3">
                  “I trust Amrutam because the results speak for themselves.
                    Every product feels premium and delivers exactly what it promises.
                    The natural ingredients are soothing and safe for everyday use.
                    My routine has become something I actually look forward to.
                    I don’t think I’ll ever switch to anything else now.”
                </p>
                <h5 className="testimonial-name">Arvind Arora</h5>
              </div>
            </div>

          </div>

          {/* Navigation Buttons */}
          <button
            className="carousel-control-prev custom-nav"
            type="button"
            data-bs-target="#testimonialCarousel"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon custom-icon"></span>
          </button>

          <button
            className="carousel-control-next custom-nav"
            type="button"
            data-bs-target="#testimonialCarousel"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon custom-icon"></span>
          </button>

        </div>
      </div>
    </section>
  );
};

export default TestimonialComponent;
