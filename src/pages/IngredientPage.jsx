import React from "react";
import { useParams, Link } from "react-router-dom";
import back from "../assets/back.png";  
import plus from "../assets/plus.png";  
import product from '../assets/image2.png';
import Header from "../components/Header";
import SearchBox from "../components/SearchBox";
import Tools from "../components/Tools";
import DownloadApp from "../components/DownloadApp";
import Footer from "../components/Footer";
import './IngredientPage.css';

export default function IngredientPage() {
  const { name } = useParams();

  const ingredient = {
    name: name,
    img: require(`../assets/${name.toLowerCase()}.png`), 
    desc:
      "Also known as Tribulus, it's used to prevent infections and manage diabetes. It's known for its potential to boost testosterone levels and improve reproductive health",
  };

  const relatedProducts = [
    {
      name: "Amrutam Kuntal Care Herbal Shampoo | Healthy, Natural…",
      price: "₹649.00",
      img: require("../assets/product1.png"),
    },
    {
      name: "Amrutam Kuntal Care Herbal Shampoo | Healthy, Natural…",
      price: "₹649.00",
      img: require("../assets/product1.png"),
    },
    {
      name: "Amrutam Kuntal Care Herbal Shampoo | Healthy, Natural…",
      price: "₹649.00",
      img: require("../assets/product1.png"),
    },
    {
      name: "Amrutam Kuntal Care Herbal Shampoo | Healthy, Natural…",
      price: "₹649.00",
      img: require("../assets/product1.png"),
    },
  ];

  return (
    <div className="pt-5">
     <Header/>
     <SearchBox />
     <Tools />
    <div style={{ background: "#FFF7E2", minHeight: "100vh", padding: "40px" }}>
      {/* Back Button */}
      <Link to="/product/0" className="no-link-style">
        <button
          className="btn d-flex align-items-center gap-2 px-4 py-2 "
          style={{
            background: "transparent",
            border: "2px solid #3a633a",
            borderRadius: "8px",
            textDecoration: "none"
          }}
        >
          <img src={back} width="19" alt="back" />
          Back
        </button>
      </Link>

      <div className="container mt-4">
        <div className="row">

          {/* Left Section: Ingredient Photo + Description */}
         <div className="col-12 col-lg-6 d-flex flex-column align-items-center">
              <Link to={`/ingredient-details-page`} className="text-decoration-none w-100">
                <div
                  className="ingredient-card mx-auto d-flex justify-content-center align-items-center mb-3"
                  style={{
                    borderRadius: "12px",
                    border: "1px solid #D0C7B4",
                    padding: "20px",
                    cursor: "pointer",
                    maxWidth: "400px",
                  }}
                >
                  <img
                    src={ingredient.img}
                    alt={ingredient.name}
                    style={{
                      width: "100%", 
                      maxWidth: "400px",
                      height: "auto",
                      objectFit: "contain",
                    }}
                  />
                </div>
              </Link>

              <h2 className="mt-3 text-center text-lg-start">{ingredient.name}</h2>
              <p className="text-center text-lg-start" style={{ color: "#444", maxWidth: "100%", width: "420px" }}>
                {ingredient.desc}
              </p>
            </div>


         {/* Right Section: Related Products */}
              <div className="col-12 col-lg-6">
                <h4 className="mb-3">
                  Products with <strong>"{ingredient.name}"</strong> as primary ingredient
                </h4>

                <div className="d-flex flex-column flex-md-column gap-3">
                  {relatedProducts.map((p, i) => (
                    <div
                      key={i}
                      className="d-flex flex-column flex-sm-row justify-content-between align-items-center bg-cream position-relative p-2"
                      style={{
                        borderRadius: "14px",
                        maxWidth: "100%", // Ensure it doesn’t overflow
                      }}
                    >
                      <img
                        src={product}
                        className="ingredient-photo mb-2 mb-sm-0"
                        style={{ borderRadius: "10px", width: "100%", maxWidth: "200px", height: "auto" }}
                        alt={p.name}
                      />

                      <div className="flex-grow-1 ps-sm-3 text-center text-sm-start">
                        <p className="mt-0" style={{ fontSize: "14px" }}>
                          {p.name}
                        </p>
                        <h6 className="mt-2">{p.price}</h6>
                      </div>

                      <img
                        src={plus}
                        width="26"
                        alt="add"
                        className="position-absolute bottom-0 end-0 m-2"
                      />
                    </div>
                  ))}
                </div>
              </div>


        </div>
      </div>
    </div>
    <DownloadApp/>
    <Footer/>
    </div>
  );
}
