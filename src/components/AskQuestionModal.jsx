import React, { useState } from "react";
import "./AskQuestionModal.css";
import user from '../assets/user1.png';

export default function AskQuestionModal({ show, handleClose, icons }) {

  const [showCategoryModal, setShowCategoryModal] = useState(false);

  if (!show) return null;

  return (
    <>
      {/* Dark background overlay — behind modal */}
      <div className="modal-bg-overlay" onClick={handleClose}></div>

      {/* Modal Box */}
      <div className="modal-box p-4 shadow-lg">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4 className="m-0">Ask Question</h4>
          <button className="btn btn-light" onClick={handleClose}>
            ✕
          </button>
        </div>

        {/* User Row */}
        <div className="d-flex align-items-center gap-3 mb-4">
          <img
            src={user}
            alt="profile"
            className="rounded-circle"
            height={50}
            width={50}
          />
          <div>
            <strong>Priya Singh</strong>
            <select className="form-select form-select-sm mt-1 w-auto">
              <option>Public</option>
              <option>Private</option>
            </select>
          </div>
          <button className="btn text-white px-4 ms-auto" style={{ background: "#276736" }}>
            Ask
          </button>
        </div>

        {/* Fields */}
        <div className="mb-3">
          <label className="form-label">Add Question *</label>
          <textarea className="form-control" rows={2} placeholder="Ask your question here"></textarea>
          <small className="text-muted float-end">max 50 words</small>
        </div>

        <div className="mb-3">
          <label className="form-label">Add Description *</label>
          <textarea className="form-control" rows={3} placeholder="Add your description here"></textarea>
          <small className="text-muted float-end">max 70 words</small>
        </div>

        <div>
          <label className="form-label">Attachments</label>
          <div className="position-relative">

            {/* Input box */}
            <input
              className="form-control ps-5"
              placeholder="Add attachments"
              style={{ height: "48px" }}
            />

            {/* Icons inside the input */}
            <div
              className="position-absolute top-50 end-0 translate-middle-y d-flex gap-2 px-2"
            >
              <img src={icons.video} height={24} alt="video" style={{cursor:"pointer"}} />
              <img src={icons.photo} height={24} alt="pic" style={{cursor:"pointer"}} />
              <img src={icons.doc} height={24} alt="document" style={{cursor:"pointer"}} />
            </div>
          </div>

          {/* Open Category Modal */}
          <div
            className="mt-3 text-green cursor-pointer d-flex align-items-center"
            style={{cursor:"pointer"}}
            onClick={() => setShowCategoryModal(true)}
          >
            <img src={icons.add} height={24} className="pb-1 pe-2" alt="select" />
            Select Category
          </div>

          {/* CATEGORY MODAL */}
          {showCategoryModal && (
            <div className="modal-overlay">
              <div className="category-modal">

                <button
                  className="close-btn h6 mb-4"
                  onClick={() => setShowCategoryModal(false)}
                >
                  ✕
                </button>

                <h4 className="text-center fw-bold mt-2">Select a Category for Your Question</h4>
                <p className="text-center text-muted">
                  Helps doctors respond faster and accurately
                </p>

                <input
                  type="text"
                  placeholder="Search for concern"
                  className="ask-search-input"
                />

                <div className="tags-container">
                  {[
                    "Hair fall", "Digestion", "Obesity", "Anxiety", "Hypertension",
                    "Allergies", "Anemia", "Sleep disorders", "Influenza",
                    "Acne", "Sinusitis", "Infertility", "General"
                  ].map((item) => (
                    <div className="tag" key={item}>{item}</div>
                  ))}
                </div>

                <div className="d-flex justify-content-center mt-3">
                  <span className="skip" onClick={() => setShowCategoryModal(false)}>Skip</span>
                  <span  style={{cursor:"pointer"}} className="bg-green rounded text-light px-4 py-2 border-none cursor-pointer">Add Concern</span>
                </div>

              </div>
            </div>
          )}

        </div>
      </div>
    </>
  );
}
