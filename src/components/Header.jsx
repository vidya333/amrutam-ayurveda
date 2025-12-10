import React, { useState } from "react";
import "./Header.css";
import myIcon from "../assets/Vector.png";
import logo from "../assets/logo.png";
import callIcon from "../assets/Call.png";
import pocket from "../assets/pocket.png";
import cart from "../assets/cart.png";
import bell from "../assets/bell.png";
import user from "../assets/user.png";
import down from "../assets/down.png";
import menu from "../assets/menu.png";
import wallet from "../assets/wallet.png";
import trolly from "../assets/trolly.png";
import login from "../assets/login.png";
import one from "../assets/one.png";
import two from "../assets/two.png";
import { Link } from "react-router-dom";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* TOP GRAY BAR (Desktop only) */}
      <div className="bg-gray d-none d-lg-block fixed-top">
        <span className="container top-gray-bar py-2 px-3 d-flex justify-content-center align-items-center text-light">
          <span className="text-light ms-5">
            Your first 5 minutes instant call is free.
            <button className="free-call-btn bg-green px-5 py-2 mx-4">
              <img
                src={myIcon}
                alt="icon"
                width="11px"
                height="11px"
                className="m-2"
              />
              Try Instant Free Call Now
            </button>
          </span>
        </span>
      </div>

      {/* TOP CONTACT BAR (Desktop only) */}
      <div className="top-bar pt-2 px-3 d-lg-flex justify-content-between align-items-center d-none d-lg-flex">
        <span className="contact-number">
          <img src={callIcon} alt="logo" width="15px" className="pb-1" /> +91
          9826352321
        </span>

        <Link className="navbar-brand mx-auto py-3" to="/">
          <img src={logo} alt="logo" width="150px" />
        </Link>

        <span style={{ minWidth: "150px" }}></span>
      </div>

      {/* DESKTOP NAVBAR */}
      <nav className="main-nav px-4 py-0 d-none d-xl-block">
        <div className="nav-grid">
          <div className="left"></div>

          <ul className="nav-links">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/find-doctor">Find Doctors</Link>
            </li>
            <li>
              <Link to="/ingredient-details-page">Lab Tests</Link>
            </li>
            <li>
              <Link to="/shop">Shop</Link>
            </li>
            <li>
              <Link to="/forum">Forum</Link>
            </li>
            <li>
              <Link to="/about">About Us</Link>
            </li>
          </ul>

          <div className="icons pt-1 d-none d-xl-flex">
            <ul className="list-unstyled d-flex gap-3 pt-2 align-items-center">
              {/* Pocket Icon with Badge */}
              <li className="icon-wrapper position-relative">
                <img
                  src={pocket}
                  alt="nav icons"
                  style={{ borderRadius: "100%" }}
                />
                <img
                  src={one}
                  alt="badge"
                  className="badge-icon position-absolute"
                />
              </li>

              {/* Cart Icon with Badge */}
              <li className="icon-wrapper position-relative">
                <img src={cart} alt="nav icons" />
                <img
                  src={two}
                  alt="badge"
                  className="badge-icon position-absolute"
                />
              </li>

              {/* Other Icons without badge */}
              <li>
                <img src={bell} alt="nav icons" />
              </li>
              <li>
                <img src={user} alt="nav icons" />
              </li>
              <li>
                <img src={down} alt="nav icons" />
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* MOBILE NAVBAR */}
      <nav
        className="d-lg-none px-4 py-1 d-flex justify-content-between 
      align-items-center bg-white shadow-sm  fixed-top"
      >
        <img
          src={menu}
          alt="menu"
          width="30"
          className="cursor-pointer"
          onClick={() => setOpen(!open)}
        />

        <Link to="/">
          <img src={logo} alt="logo" width="120" />
        </Link>

        <ul className="list-unstyled d-flex gap-3 pt-2 align-items-center ">
          <li>
            <img src={wallet} alt="nav icons" />
          </li>
          <li>
            <img src={trolly} alt="nav icons" />
          </li>
          <li>
            <img src={login} alt="nav icons" />
          </li>
        </ul>

        {/* Collapsible Menu */}
        {open && (
          <ul className="list-unstyled mobile-menu position-absolute top-100 start-0 w-100 bg-white shadow p-4 d-flex flex-column gap-3">
            <li>
              <Link
                to="/"
                className="text-decoration-none text-green fw-semibold"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/find-doctor"
                className="text-decoration-none text-green fw-semibold"
              >
                Find Doctors
              </Link>
            </li>
            <li>
              <Link
                to="/ingredient-details-page"
                className="text-decoration-none text-green fw-semibold"
              >
                Lab Tests
              </Link>
            </li>
            <li>
              <Link
                to="/shop"
                className="active text-decoration-none text-green fw-semibold"
              >
                Shop
              </Link>
            </li>
            <li>
              <Link
                to="/forum"
                className="text-decoration-none text-green fw-semibold"
              >
                Forum
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="text-decoration-none text-green fw-semibold"
              >
                About Us
              </Link>
            </li>
          </ul>
        )}
      </nav>
    </>
  );
};

export default Header;
