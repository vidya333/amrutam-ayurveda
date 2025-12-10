import React from "react";
import phone from "../assets/phone.png";
import google from "../assets/playstore.png";
import chat from "../assets/chat.png";
import engagement from "../assets/engagement.png";
import downloads from "../assets/downloads.png";
import arrow from "../assets/arrow.png";
import "./DownloadApp.css";

function DownloadApp() {
  return (
    <div className="download-container bg-cream">

      {/* LEFT TEXT SIDE */}
      <div className="left-section">
        <h2 className="download-title">Download Amrutam Ayurveda App Now</h2>

        <p className="download-subtitle">
          The Amrutam Ayurveda App is your one-stop app for all things Ayurveda! 
          Apart from mimicking the website, the app has added benefits
        </p>

        <div className="features-grid">
          <div className="feature-card d-flex align-items-center">
            <img src={chat} alt="" />
            Access To Prescriptions
          </div>
          <div className="feature-card d-flex align-items-center">
            <img src={chat} alt="" />
            Track Health Efficiently
          </div>
          <div className="feature-card d-flex align-items-center">
            <img src={chat} alt="" />
            Direct Chat With Doctors
          </div>
          <div className="feature-card d-flex align-items-center">
            <img src={chat} alt="" />
            <span>In-App Reminders For Consultations</span>
          </div>
        </div>

        <div className="download-buttons">
          <img src={google} alt="google play" className="store-btn" />
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="right-section d-none d-lg-block">

        {/* Green Graph Card */}
        <img src={engagement} alt="" className="graph-card" />

        {/* Arrow Top */}
        <div className="arrow arrow-right">
            <img src={arrow} alt="" />
        </div>

        {/* Phone */}
        <img src={phone} alt="phone" className="phone-img" />

        {/* Arrow Bottom */}
        <div className="arrow arrow-left">
            <img src={arrow} alt="" />
        </div>

        {/* Yellow Download Box */}
        <img src={downloads} alt="downloads" className="download-box" />
      </div>

    </div>
  );
}

export default DownloadApp;
