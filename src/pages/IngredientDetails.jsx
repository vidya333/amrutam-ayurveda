import React from "react";
import back from "../assets/back.png";
import mainImg from "../assets/chitrak.png";
import tick from "../assets/tick.png";
import vata from "../assets/vata.png";
import kapha from "../assets/kapha.png";
import pitta from "../assets/pitta.png";

import rasaIcon from "../assets/rasa.png";
import veeryaIcon from "../assets/veerya.png";
import gunaIcon from "../assets/guna.png";
import vipakaIcon from "../assets/vipaka.png";

import form1 from "../assets/form1.png";
import form2 from "../assets/form2.png";
import form3 from "../assets/form3.png";
import form4 from "../assets/form4.png";

import use1 from "../assets/use1.png";
import use2 from "../assets/use2.png";
import use3 from "../assets/use3.png";
import use4 from "../assets/use4.png";
import use5 from "../assets/use5.png";

import chitrak1 from "../assets/chitrak1.png";
import chitrak2 from "../assets/chitrak2.png";
import chitrak3 from "../assets/chitrak3.png";
import chitrak4 from "../assets/chitrak4.png";

import rootIcon from "../assets/root.png";
import rootBarkIcon from "../assets/rootbark.png";
import leafIcon from "../assets/leaves.png";
import locationIcon from "../assets/location.png";

import Header from "../components/Header";
import SearchBox from "../components/SearchBox";
import Tools from "../components/Tools";
import BenefitsSection from "../components/BenefitsSection";
import ProductsWithChitrak from "../components/ProductsWithChitrak";
import Footer from "../components/Footer";
import './IngredientDetails.css'
import { Link } from "react-router-dom";

export default function IngredientDetails() {
  return (
    <div className="bg-cream pt-5">
       <Header/>
       <SearchBox/>
       <Tools/>
        <div className="container py-5" style={{ background: "#FFF7EB" }}>
        {/* Back Button */}
        <Link to="/ingredient/Shatavar" className="no-link-style">
        <button
            className="btn d-flex align-items-center gap-2 px-3 py-1"
            style={{
                background: "transparent",
                border: "1px solid #222",
                borderRadius: "8px",
            }}
            >
            <img src={back} width="16" alt="back" /> Back
            </button>
        </Link>
            

        <div className="row mt-4">
            {/* Left Image */}
            <div className="col-lg-5 d-flex justify-content-center">
            <img src={mainImg} alt="Chitrak" className="rounded" 
            style={{minWidth:"400px", height:"400px"}} />
            </div>

            {/* Right Details */}
            <div className="col-lg-7 px-4 pt-4">
            <h2 className="fw-bold">Chitrak - Plumbago zeylancia</h2>
            <h5 className="text-muted">(Sanskrit - चित्रक)</h5>

            <p className="mt-3" style={{ fontSize: "15px" }}>
                Chitrak, also known as Ceylon Leadwort or Doctorbush, is a powerful
                Ayurvedic herb valued for its ability to improve digestion, reduce
                inflammation, and detoxify the body. It is great for boosting
                metabolism, enhancing skin health, and easing joint pain.
            </p>

            <h5 className="fw-bold mt-4 text-center">Why Chitrak?</h5>

            {/*LIST VERSION — visible on md / lg / xl screens*/}
            <div className="d-none d-md-flex justify-content-center">
            <ul
                className="list-unstyled mt-3"
                style={{
                fontSize: "15px",
                maxWidth: "650px",
                width: "100%",
                }}
            >
                <li className="d-flex align-items-start gap-2 mb-3">
                <img src={tick} width="20" alt="tick" />
                <span>
                    Chitrak is valued because it helps lower blood sugar, boosts digestion,
                    and reduces anxiety.
                </span>
                </li>

                <li className="d-flex align-items-start gap-2 mb-3">
                <img src={tick} width="20" alt="tick" />
                <span>
                    It also protects the skin and speeds up wound healing with its
                    antioxidant and antimicrobial properties.
                </span>
                </li>

                <li className="d-flex align-items-start gap-2">
                <img src={tick} width="20" alt="tick" />
                <span>
                    It is most used in Ayurvedic medicines for indigestion.
                </span>
                </li>
            </ul>
            </div>

            {/*CARD VERSION — visible on small screens */}
            <div
            className="d-flex d-md-none flex-wrap justify-content-center gap-4 mt-4"
            style={{ maxWidth: "900px", margin: "0 auto" }}
            >
            {/* Card 1 */}
            <div className="text-center" style={{ width: "160px" }}>
                <img src={chitrak1} width="48" alt="lowers" />
                <h6 className="fw-bold mt-2">Lowers Blood Sugar</h6>
                <p className="small m-0">
                Helps regulate glucose <br /> levels naturally
                </p>
            </div>

            {/* Card 2 */}
            <div className="text-center" style={{ width: "160px" }}>
                <img src={chitrak2} width="48" alt="digestion" />
                <h6 className="fw-bold mt-2">Boosts Digestion</h6>
                <p className="small m-0">
                Aids in breaking down food <br /> & enhances metabolism
                </p>
            </div>

            {/* Card 3 */}
            <div className="text-center" style={{ width: "160px" }}>
                <img src={chitrak3} width="48" alt="anxiety" />
                <h6 className="fw-bold mt-2">Reduces Anxiety</h6>
                <p className="small m-0">
                Calms the nervous system <br /> and promotes relaxation
                </p>
            </div>

            {/* Card 4 */}
            <div className="text-center" style={{ width: "160px" }}>
                <img src={chitrak4} width="48" alt="wound" />
                <h6 className="fw-bold mt-2">Wound Healing</h6>
                <p className="small m-0">
                Supports skin regeneration <br /> with antioxidants
                </p>
            </div>
            </div>


            {/* Prakriti Impact */}
            <div className="prakriti-section">
            <h5 className="prakriti-title">Prakriti Impact</h5>

            <div className="prakriti-grid">
                <div className="prakriti-item">
                <img src={vata} alt="Vata" />
                </div>
                <div className="prakriti-item">
                <img src={kapha} alt="Kapha" />
                </div>
                <div className="prakriti-item">
                <img src={pitta} alt="Pitta" />
                </div>
            </div>
            </div>


            <BenefitsSection/>
               {/* -------------------- AYURVEDIC PROPERTIES -------------------- */}

               <div className="mt-5">
                    <h4 className="fw-semibold mb-4">Ayurvedic Properties</h4>

                    <div className="d-flex flex-wrap justify-content-center justify-content-md-between gap-3">
                        
                        {/* Rasa */}
                        <div className="text-center" style={{ width: "150px" }}>
                        <img src={rasaIcon} width="42" alt="Rasa" />
                        <h6 className="mt-2 fw-bold">Rasa</h6>
                        <p className="m-0 small">Katu (Pungent)</p>
                        <p className="m-0 small text-muted">Stimulates salivation and digestion</p>
                        </div>

                        {/* Veerya */}
                        <div className="text-center" style={{ width: "150px" }}>
                        <img src={veeryaIcon} width="42" alt="Veerya" />
                        <h6 className="mt-2 fw-bold">Veerya</h6>
                        <p className="m-0 small">Ushna (Hot)</p>
                        <p className="m-0 small text-muted">
                            Increases heat and energy in the body
                        </p>
                        </div>

                        {/* Guna */}
                        <div className="text-center" style={{ width: "150px" }}>
                        <img src={gunaIcon} width="42" alt="Guna" />
                        <h6 className="mt-2 fw-bold">Guna</h6>
                        <p className="m-0 small">Laghu (Light), Ruksha (Dry), Tikshna (Sharp)</p>
                        <p className="m-0 small text-muted">Easy to digest, reduces heaviness</p>
                        </div>

                        {/* Vipaka */}
                        <div className="text-center" style={{ width: "150px" }}>
                        <img src={vipakaIcon} width="42" alt="Vipaka" />
                        <h6 className="mt-2 fw-bold">Vipaka</h6>
                        <p className="m-0 small">Katu (Pungent)</p>
                        <p className="m-0 small text-muted">Drying and stimulating even after digestion</p>
                        </div>
                    </div>
                    </div>


                {/* -------------------- IMPORTANT FORMULATIONS -------------------- */}

               <div className="mt-5">
  <h4 className="fw-semibold mb-4">Important formulations</h4>

  <div className="d-flex justify-content-center gap-4 flex-wrap pt-2">

    <div className="text-center mx-2">
      <img src={form1} width="50" alt="Chitrak Haritaki" />
      <p className="mt-1 small fw-semibold">Chitrak Haritaki</p>
    </div>

    <div className="text-center mx-2">
      <img src={form2} width="50" alt="Chitrakadi Vati" />
      <p className="mt-1 small fw-semibold">Chitrakadi Vati</p>
    </div>

    <div className="text-center mx-2">
      <img src={form3} width="50" alt="Kalyanagulam" />
      <p className="mt-1 small fw-semibold">Kalyanagulam</p>
    </div>

    <div className="text-center mx-2">
      <img src={form4} width="50" alt="Chitrakadi Churna" />
      <p className="mt-1 small fw-semibold">Chitrakadi Churna</p>
    </div>

  </div>
                </div>


                {/* -------------------- THERAPEUTIC USES -------------------- */}

                <div className="mt-5">
                    <h4 className="fw-semibold mb-3">Therapeutic uses</h4>

                    <div className="d-flex flex-wrap justify-content-center gap-4">

                        {/* Use 1 */}
                        <div className="text-center">
                        <div
                            style={{
                            width: "100px",
                            height: "100px",
                            borderRadius: "50%",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            }}
                        >
                            <img src={use1} width="94" alt="" />
                        </div>
                        <p className="small mt-1 fw-semibold">Agnimandya</p>
                        </div>

                        {/* Use 2 */}
                        <div className="text-center">
                        <div
                            style={{
                            width: "100px",
                            height: "100px",
                            borderRadius: "50%",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            }}
                        >
                            <img src={use2} width="94" alt="" />
                        </div>
                        <p className="small mt-1 fw-semibold">Grahani Rog</p>
                        </div>

                        {/* Use 3 */}
                        <div className="text-center">
                        <div
                            style={{
                            width: "100px",
                            height: "100px",
                            borderRadius: "50%",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            }}
                        >
                            <img src={use3} width="94" alt="" />
                        </div>
                        <p className="small mt-1 fw-semibold">Arsha</p>
                        </div>

                        {/* Use 4 */}
                        <div className="text-center">
                        <div
                            style={{
                            width: "100px",
                            height: "100px",
                            borderRadius: "50%",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            }}
                        >
                            <img src={use4} width="94" alt="" />
                        </div>
                        <p className="small mt-1 fw-semibold">Udara Shula</p>
                        </div>

                        {/* Use 5 */}
                        <div className="text-center">
                        <div
                            style={{
                            width: "100px",
                            height: "100px",
                            borderRadius: "50%",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            }}
                        >
                            <img src={use5} width="94" alt="" />
                        </div>
                        <p className="small mt-1 fw-semibold">Gudasotha</p>
                        </div>

                    </div>
                    </div>

                {/* -------------------- PLANT PARTS AND ITS PURPOSE -------------------- */}

                <div className="mt-5">
                <h3 className="fw-bold mb-4">Plant parts and its purpose</h3>

                <div className="d-flex flex-wrap justify-content-center justify-content-md-between gap-3">

                    {/* Root */}
                    <div className="text-center" style={{ width: "150px" }}>
                    <img src={rootIcon} width="48" alt="Root" />
                    <h5 className="mt-2 fw-bold">Root</h5>
                    <p className="small m-0">
                        Digestion, Skin conditions,<br />
                        manage blood sugar level.
                    </p>
                    </div>

                    {/* Root bark */}
                    <div className="text-center" style={{ width: "150px" }}>
                    <img src={rootBarkIcon} width="48" alt="Root Bark" />
                    <h5 className="mt-2 fw-bold">Root bark</h5>
                    <p className="small m-0">
                        Manage obesity, metabolism<br />
                        and assist in weight loss.
                    </p>
                    </div>

                    {/* Leaves */}
                    <div className="text-center" style={{ width: "150px" }}>
                    <img src={leafIcon} width="48" alt="Leaves" />
                    <h5 className="mt-2 fw-bold">Leaves</h5>
                    <p className="small m-0">
                        Used externally for skin<br />
                        conditions and wounds.
                    </p>
                    </div>

                </div>
                </div>

                {/* -------------------- BEST COMBINED WITH -------------------- */}

                <div className="mt-5">
                <h3 className="fw-bold mb-2">Best combined with</h3>

                <p className="small">
                    Pipplai, Haritakai, Guggulu, Punarnava, Amla, Giloy
                </p>
                </div>


                {/* -------------------- GEOGRAPHICAL LOCATIONS -------------------- */}

                <div className="mt-5">
                <h3 className="fw-bold mb-2">Geographical locations</h3>

                <div className="d-flex align-items-start gap-2">
                    <img src={locationIcon} width="12" alt="Location" className="pt-1" />

                    <p className="small m-0">
                    It is native to tropical and subtropical regions worldwide,
                    including India and Sri Lanka.
                    </p>
                </div>
                </div>

            </div>
        </div>
        </div>
        <h4 className="container">Products with "Chitrak" as primary ingredient</h4>
        <ProductsWithChitrak/>
        <Footer/>
    </div>
  );
}
