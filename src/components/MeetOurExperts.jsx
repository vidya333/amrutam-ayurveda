import React from "react";
import expert from "../assets/expert.png";
import star from "../assets/star.png";
import next from "../assets/next.png";
import prev from "../assets/prev.png";
import cap from "../assets/cap.png";
import chevron from "../assets/chevron-right.png";
import skinspec from "../assets/skinspecalist.png";

export default function MeetOurExperts() {
  const experts = [
    {
      name: "Dr. Vaishali Sharma",
      role: "Ayurveda Practitioner (BAMS, MD)",
      exp: "25 years of experience",
      spec: "Skin Specialist",
      rating: "4.5",
      img: expert,
    },
    {
      name: "Dr. Vaishali Sharma",
      role: "Ayurveda Practitioner (BAMS, MD)",
      exp: "25 years of experience",
      spec: "Skin Specialist",
      rating: "4.5",
      img: expert,
    },
    {
      name: "Dr. Vaishali Sharma",
      role: "Ayurveda Practitioner (BAMS, MD)",
      exp: "25 years of experience",
      spec: "Skin Specialist",
      rating: "4.5",
      img: expert,
    },
  ];

  return (
    <div className="w-100 py-5" style={{ background: "#FAF3E8" }}>
      <h3 className="text-center my-5">Meet our Experts</h3>

      <div
        className="container position-relative"
        style={{ maxWidth: "1200px" }}
      >
        {/* Prev Button */}
        <button
          className="btn position-absolute d-none d-lg-block"
          style={{
            left: "25px",
            top: "50%",
            transform: "translateY(-50%)",
            borderRadius: "50%",
         
          }}
        >
          <img src={prev} alt="prev"  />
        </button>

        <div className="row justify-content-center">
          {experts.map((e, i) => (
            <div className="col-md-3 d-flex justify-content-center mb-4 gap-5" key={i}>
              <div
                className="card border-0"
                style={{
                  borderRadius: "25px",
                  background: "#F7EEDC",
                  overflow: "hidden",
                  width: "100%",
                  maxWidth: "300px",
                }}
              >
                <div className="text-center mt-4 position-relative">
                  <img
                    src={e.img}
                    className="rounded-circle"
                    width="120"
                    height="120"
                    alt="expert"
                  />

                  {/* Rating Badge */}
                  <div
                    className="position-absolute start-50 translate-middle-x px-2 py-1"
                    style={{
                      bottom: "-10px",
                      background: "black",
                      color: "white",
                      borderRadius: "20px",
                      fontSize: "14px",
                    }}
                  >
                    {e.rating}
                    <img
                      src={star}
                      alt="star"
                      width="12"
                      className="ms-1"
                    />
                  </div>
                </div>

                <div className="card-body text-center mt-3">
                  <h5 className="fw-bold">{e.name}</h5>
                  <p className="text-muted">{e.role}</p>

                  <div className="d-flex justify-content-center align-items-center gap-2 mb-2">
                    <img src={cap} alt="" width="20" />
                    <span className="text-muted small">{e.exp}</span>
                  </div>

                  <div className="d-flex justify-content-center align-items-center gap-2">
                    <img src={skinspec} alt="" width="150" />
                  </div>
                </div>

                <button
                  className="w-100 py-3 text-white fw-semibold border-0"
                  style={{
                    background: "#2E7139",
                    borderBottomLeftRadius: "25px",
                    borderBottomRightRadius: "25px",
                  }}
                >
                  Book a session
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Next Button */}
        <button
          className="btn position-absolute d-none d-lg-block"
          style={{
            right: "25px",
            top: "50%",
            transform: "translateY(-50%)",
            borderRadius: "50%",
          
          }}
        >
          <img src={next} alt="next" />
        </button>
      </div>

      {/* Dots */}
      <div className="d-flex justify-content-center mt-4 gap-2">
        <div
          className="rounded-circle"
          style={{
            width: "10px",
            height: "10px",
            background: "#bcbcbc",
          }}
        ></div>
        <div
          className="rounded-circle"
          style={{ width: "10px", height: "10px", background: "#444" }}
        ></div>
        <div
          className="rounded-circle"
          style={{
            width: "10px",
            height: "10px",
            background: "#bcbcbc",
          }}
        ></div>
      </div>

      <div className="text-center mt-4">
        <button className="btn">
            <span className="border-green text-green px-4 py-2 rounded fw-semibold">Find more experts
            <img src={chevron} width="16" className="ms-2" alt="next" />
            </span>
        </button>
      </div>
    </div>
  );
}
