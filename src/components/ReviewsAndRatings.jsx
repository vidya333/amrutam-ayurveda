import React from "react";
import stars from '../assets/5star.png';
import avtar from '../assets/avtar.png';
import SummerCollection from "./SummerCollection";

export default function ReviewsAndRatings() {
  const reviews = [
    {
      user: "Sabarinath J",
      date: "20 January 2023",
      rating: 5,
      text:
        "Might be bit early to confirm but yes I can see noticeable difference in my hairfall. will write again after using it for longer periods",
    },
    {
      user: "Sabarinath J",
      date: "20 January 2023",
      rating: 5,
      text:
        "Might be bit early to confirm but yes I can see noticeable difference in my hairfall. will write again after using it for longer periods",
    },
  ];

  return (
    <div className="bg-cream w-full py-10">
      <h3 className="text-center text-3xl font-semibold my-4 py-4">
        Reviews and Ratings
      </h3>

      <div className="container mx-auto">
        {/* Rating Summary */}
        <div className="d-flex flex-column flex-md-row justify-content-center justify-content-md-between align-items-center gap-3 mb-5">
          <div className="bg-peach p-4 rounded d-flex flex-column flex-md-row align-items-center text-center text-md-start">
            <h2 className="p-2">5.0</h2>
            <div className="pt-2">
              <img src={stars} alt="stars" className="mb-2 mb-md-0" />
              <p className="text-gray-600 mb-0">Based on 20 reviews</p>
            </div>
          </div>

          <div className="d-flex flex-wrap justify-content-center gap-2 mt-3 mt-md-0">
            <button className="border px-4 py-3 rounded shadow-sm bg-cream text-green fw-semibold">
              See More Reviews
            </button>
            <button className="border px-4 py-3 rounded shadow-sm bg-cream text-green fw-semibold">
              Write a review
            </button>
          </div>
        </div>

        {/* Review List */}
        <div className="d-flex flex-column align-items-center">
          {reviews.map((r, i) => (
            <div
              key={i}
              className="bg-peach p-3 rounded d-flex flex-column flex-md-row align-items-center w-100 w-md-75 my-3"
            >
              <img src={avtar} alt="avtar" className="mb-3 mb-md-0 me-md-3" style={{ width: "60px", height: "60px", borderRadius: "50%" }} />

              <div className="text-center text-md-start">
                <p className="mb-2">{r.text}</p>
                <ul className="d-flex flex-wrap justify-content-center justify-content-md-start list-unstyled gap-3 mb-0">
                  <li className="text-gray">{r.user}</li>
                  <li className="text-gray">{r.date}</li>
                  <li className="text-gray"><img src={stars} alt="stars" /></li>
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* People Also Bought */}
      <h4 className="text-center text-2xl font-semibold py-4 mt-5">
        People have also bought
      </h4>

      <div className="container mx-auto">
        <SummerCollection />
      </div>
    </div>
  );
}
