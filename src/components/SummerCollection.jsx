import React from "react";
import { useNavigate } from "react-router-dom";
import image1 from "../assets/image1.png";
import image2 from "../assets/image2.png";
import image3 from "../assets/image3.png";
import plus from "../assets/plus.png";
import next from "../assets/next.png";
import "./SummerCollection.css";

function SummerCollection() {
  const navigate = useNavigate();
  const products = [
    {
      img: image1,
      title: "Amrutam Kuntal care Hair Spa | Do-it yourself Hair Treatment",
      price: "₹ 649.00 • 200 ml",
      rating: 4.5,
      reviews: 52,
    },
    {
      img: image2,
      title: "Amrutam Kuntal Care Herbal Shampoo | Healthy, Natural and Dynamic Hair",
      price: "₹ 649.00 • 200 ml",
      rating: 4.5,
      reviews: 52,
    },
    {
      img: image3,
      title: "Amrutam Nari Sondarya Malt | Complete Care For Women's Health And Beauty",
      price: "₹ 649.00 • 200 ml",
      rating: 4.5,
      reviews: 52,
    },
  ];

  return (
    <div className="summer-container my-4 py-4 bg-cream container position-relative">

      <div className="cards-row justify-content-center flex-wrap">
        {products.map((item, index) => (
          <div
            className="product-card"
            key={index}
            onClick={() => navigate(`/product/${index}`)}
          >
            <img src={item.img} className="product-img" alt="product" />

            <span className="text-center product-details">
              <p className="product-title my-0 pt-2">{item.title}</p>
              <p className="price my-0">{item.price}</p>
              <div className="rating-row">
                <span className="stars">★★★★★</span>
                <span className="reviews">({item.reviews})</span>
              </div>
            </span>

            {/* Add Button */}
            <button className="add-btn">
              <img src={plus} alt="plus" />
            </button>
          </div>
        ))}
      </div>

      {/* NEXT ARROW BUTTON */}
      <button className="next-btn d-none d-xl-flex">
        <img src={next} alt="next" />
      </button>
    </div>
  );
}

export default SummerCollection;
