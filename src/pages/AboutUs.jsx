import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./AboutUs.css";
import Header from "../components/Header";
import DownloadApp from "../components/DownloadApp";
import Footer from "../components/Footer";
import Tools from "../components/Tools";
import MeetOurExperts from "../components/MeetOurExperts";

export default function AboutUs() {
  return (
    <div className="bg-cream pt-5">

      {/* HEADER */}
      <Header/>
      <section className="text-green text-center py-5 px-3 about-banner">
        <h1 className="fw-semibold">About Amritam Ayurved</h1>
        <p className="mt-2">
          Blending ancient Ayurvedic wisdom with modern healing.
        </p>
      </section>
      <Tools/>

      {/* WHO WE ARE */}
      <section className="container py-5">
        <div className="row g-4 align-items-center">
          <div className="col-lg-6">
            <div className="about-card shadow-sm p-4 rounded">
              <h2 className="text-green fw-semibold mb-3">Who We Are</h2>
              <p className="text-gray">
                Amrutam is an Ayurvedic lifestyle brand deeply rooted in ancient wisdom and dedicated to delivering real wellness results. We carefully source high-quality natural ingredients to create our unique formulations, like the popular Nari Sondarya Malt, ensuring the efficacy and authenticity of our products. As we grow, building strong and reliable relationships with our vendors is crucial to maintaining our commitment to quality and meeting the increasing demand for our Ayurvedic offerings.
              </p>
              <p className="text-gray mt-3">
                Every solution we offer is grounded in authentic Ayurvedic
                principles, ensuring harmony between body, mind, and spirit.
              </p>
            </div>
          </div>

          <div className="col-lg-6 text-center">
            <img
              src="https://images.unsplash.com/photo-1600431521340-491eca880813?auto=format&fit=crop&w=800&q=70"
              alt="Ayurveda"
              className="img-fluid rounded"
            />
          </div>
        </div>
      </section>

      {/* VALUES SECTION */}
      <section className="container py-5">
        <h2 className="text-green fw-semibold text-center mb-4">
          Our Core Principles
        </h2>

        <div className="row g-4">
          {[
            {
              title: "Family",
              desc: " We foster a supportive and close-knit environment where everyone feels like they belong. ",
            },
            {
              title: "Faith",
              desc: "We have faith in our mission, our products, and most importantly, in our people. We believe in your ability to take ownership of your work and make a real impact.",
            },
            {
              title: "Future",
              desc: "We are forward-thinking, constantly innovating, and committed to providing opportunities for personal and professional growth. We're building a sustainable legacy for generations to come.",
            },
            {
              title: "Freedom",
              desc: "We champion autonomy and trust. You'll have the freedom to manage your work, make decisions, and contribute your unique ideas.",
            },
          ].map((item, i) => (
            <div key={i} className="col-md-6 col-lg-3">
              <div className="value-box text-center p-4 rounded  bg-peach h-100">
                <h4 className="text-green fw-semibold">{item.title}</h4>
                <p className="text-gray mt-2">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MISSION SECTION */}
      <section className="container py-5">
        <div className="about-card p-4 shadow-sm rounded">
          <h2 className="text-green fw-semibold mb-3">Our Mission</h2>
          <p className="text-gray">
            Our mission is to make Ayurveda accessible to every household.  
            We combine timeless Ayurvedic knowledge with modern technology to  
            deliver reliable health support—from consultations to wellness products  
            and community guidance.
          </p>
        </div>
      </section>

      <MeetOurExperts/>

      <DownloadApp/>
      {/* CTA SECTION */}
      <section className="text-green text-center py-5 ">
        <h2 className="fw-semibold">Join the Amritam Wellness Journey</h2>
        <p className="mt-2">
          Experience Ayurveda created for modern living.
        </p>
        <button className="btn bg-peach text-green px-4 py-2 fw-semibold mt-3 rounded">
          Explore Our Services
        </button>
      </section>
      <Footer/>
    </div>
  );
}
