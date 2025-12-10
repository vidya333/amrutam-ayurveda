import React from "react";
import bannerImg from "../assets/homeBanner.png";
import "./BannerComponent.css";


const BannerComponent = () => {
  return (
    <section className="banner-section">
      <div className="container">
        <div className="row align-items-center">

          {/* LEFT TEXT */}
          <div className="col-md-6 col-12">
            <h1 className="banner-title">
              Discover the Power of With <span>
                 Amrutam Ayurveda !</span>
            </h1>

            <p className="banner-subtext">
              Natural, authentic, and holistic wellness for your body, mind, and soul.
            </p>

            <a href="/shop" className="btn banner-btn mt-3 bg-green rounded text-light px-4 py-2">
              Shop Now
            </a>
          </div>

          {/* RIGHT IMAGE */}
          <div className="col-md-6 col-12 text-center mt-4 mt-md-0">
            <img
              src={bannerImg}
              alt="Amrutam Ayurveda Banner"
              className="img-fluid banner-img rounded"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BannerComponent;
