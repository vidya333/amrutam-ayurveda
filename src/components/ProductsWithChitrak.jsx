import React from "react";
import { useNavigate } from "react-router-dom";
import image1 from "../assets/image1.png";
import plus from "../assets/plus.png";
import "./ProductsWithChitrak.css";

function ChitrakProducts() {
  const navigate = useNavigate();

  const products = [
    {
      img: image1,
      title: "Amrutam Kuntal care Hair Spa | Do-it yourself Hair Treatment",
      price: "₹ 649.00 • 200 ml",
      reviews: 52,
    },
    {
      img: image1,
      title: "Amrutam Kuntal Care Herbal Shampoo | Healthy, Natural and Dynamic Hair",
      price: "₹ 649.00 • 200 ml",
      reviews: 52,
    },
    {
      img: image1,
      title: "Amrutam Nari Sondarya Malt | Complete Care For Women's Health And Beauty",
      price: "₹ 649.00 • 200 ml",
      reviews: 52,
    },
  ];

  return (
    <div className="chitrak-container bg-cream">

      <div className="chitrak-wrapper bg-cream">

        <div className="chitrak-grid bg-cream">
          {products.map((item, index) => (
            <div
              className="chitrak-card"
              key={index}
              onClick={() => navigate(`/product/${index}`)}
            >
              
              {/* Product Image */}
              <img src={item.img} className="chitrak-img" alt="product" />

              {/* Text */}
              <div className="chitrak-info">
                <p className="chitrak-name">{item.title}</p>
                <p className="chitrak-price">{item.price}</p>
              </div>

              {/* Add Button */}
              <button className="chitrak-addbtn">
                <img src={plus} alt="add" />
              </button>

            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default ChitrakProducts;
