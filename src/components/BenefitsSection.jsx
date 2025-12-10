import React from "react";
import anxiety from "../assets/anxiety.png";
import cholesterol from "../assets/cholesterol.png";
import blood from "../assets/blood.png";
import hemorrhoids from "../assets/hemorrhoids.png";
import digestion from "../assets/digestion.png";
import arteries from "../assets/arteries.png";
import skin from "../assets/skins.png";
import wound from "../assets/wound.png";
import "./BenefitsSection.css";

const benefits = [
  { icon: anxiety, text: "Calms The Nervous System And Reduces Anxiety." },
  { icon: cholesterol, text: "Reduces Cholesterol And Supports Weight Loss." },
  { icon: blood, text: "Manages Diabetes By Lowering Blood Sugar Levels." },
  { icon: hemorrhoids, text: "Beneficial In Hemorrhoids Of Vata Origin." },
  { icon: digestion, text: "Improves Digestion And Boosts Metabolism." },
  { icon: arteries, text: "Prevents Deposits In Arteries, Supporting Heart Health." },
  { icon: skin, text: "Treats Skin Conditions Like Acne And Dermatitis." },
  { icon: wound, text: "Speeds Up Wound Healing And Promotes New Skin Growth." }
];

export default function BenefitsSection() {
  return (
    <div className="benefit-container">
      <h4 className="benefit-title">Benefits</h4>

      <div className="benefit-grid">
        {benefits.map((b, i) => (
          <div className="benefit-card" key={i}>
            <img src={b.icon} alt="" className="benefit-icon" />
            <p className="benefit-text">{b.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
