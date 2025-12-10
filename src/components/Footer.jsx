import React from "react";
import "./Footer.css";
import face from '../assets/facebook.png';
import insta from '../assets/instagram.png';
import you from '../assets/youtube.png';
import link from '../assets/linkedin.png';
import pin from '../assets/pinterest.png';
import twit from '../assets/twitter.png';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container border py-5">

        {/* Contact Section */}
        <div className="footer-section">
          <h5 className="py-3">Get in touch</h5>
          <p>support@amrutam.global</p>
          <p>
            Amrutam Pharmaceuticals Pvt Ltd.,<br />
            Chitragupt Ganj, Nai Sadak, Lashkar,<br />
            Gwalior - 474001
          </p>
          <p>+91 9713171999</p>

          <div className="social-links">
            <a href="/">
              <img src={face} alt="facebook" />
            </a>
            <a href="/">
              <img src={insta} alt="facebook" />
            </a>
            <a href="/">
              <img src={you} alt="facebook" />
            </a>
            <a href="/">
              <img src={twit} alt="facebook" />
            </a>
            <a href="/">
              <img src={link} alt="facebook" />
            </a>
            <a href="/">
              <img src={pin} alt="facebook" />
            </a>
          </div>
        </div>

        {/* Information Section */}
        <div className="footer-section">
          <h5 className="py-3">Information</h5>
          <ul>
            <li>About Us</li>
            <li>Terms and Conditions</li>
            <li>Privacy Policy</li>
            <li>Privacy Policy for Mobile Apps</li>
            <li>Shipping, return and cancellation Policy</li>
            <li>International Delivery</li>
            <li>For Businesses, Hotels, and Resorts</li>
          </ul>
        </div>

        {/* Newsletter Section */}
        <div className="footer-section">
          <h5 className="py-3">
            Subscribe to our Newsletter and join<br />
            Amrutam Family today!
          </h5>

          <form className="newsletter-form">
            <input type="email" placeholder="Your Email Address" />
            <button>Subscribe</button>
          </form>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
