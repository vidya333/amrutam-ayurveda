import React, { useState } from "react";
import banner from "../assets/banner.png";
import user1 from "../assets/user1.png";
import admin from "../assets/admin.png";
import user2 from "../assets/user2.png";
import sort from "../assets/sort.png";
import love from "../assets/love.png";
import talk from "../assets/talk.png";
import save from "../assets/save.png";
import like from "../assets/like.png";
import sort1 from "../assets/sort1.png";
import sort2 from "../assets/sort2.png";
import sort3 from "../assets/sort3.png";
import sort4 from "../assets/sort4.png";
import video from "../assets/video.png";
import photo from "../assets/photo.png";
import document from "../assets/document.png";
import add1 from "../assets/add1.png";
import comment from "../assets/comment.png";
import "./Forum.css";
import Header from "../components/Header";
import AskQuestionModal from "../components/AskQuestionModal";

function Forum() {
  const [showSort, setShowSort] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedSortIcon, setSelectedSortIcon] = useState(sort);

  const icons = {
    video: video,
    photo: photo,
    doc: document,
    add: add1,
  };
  const itemStyle = {
    padding: "10px 16px",
    cursor: "pointer",
    fontSize: 14,
    color: "#444",
    whiteSpace: "nowrap",
  };
  const handleSort = (type) => {
  if (type === "recent") setSelectedSortIcon(sort1);
  if (type === "liked") setSelectedSortIcon(sort2);
  if (type === "replied") setSelectedSortIcon(sort3);
  if (type === "oldest") setSelectedSortIcon(sort4);

  setShowSort(false);
};


  return (
    <div className="forum mt-5">
      <Header />
      {/* Banner */}
      <img
        src={banner}
        alt="banner"
        style={{ width: "100%", display: "block" }}
      />

      <div
        className="forum-container"
        style={{ display: "flex", justifyContent: "center" }}
      >
        <div className="forum-card" style={{ width: "100%", maxWidth: 720 }}>
          {/* Header: Tabs + Ask button */}
          <div
            className="forum-header"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
            }}
          >
            {/* Tabs + progress line */}
            <div style={{ flex: 1 }}>
              <div
                className="forum-tabs justify-content-between"
                style={{
                  display: "flex",
                  gap: 24,
                  alignItems: "center",
                  paddingBottom: 12,
                }}
              >
                <button
                  className="active text-center w-50"
                  style={{
                    background: "none",
                    border: "none",
                    fontWeight: 500,
                    color: "#2f5f2a",
                    padding: 0,
                    fontSize: 21,
                  }}
                >
                  Questions
                </button>
                <button
                  className="text-center w-50"
                  style={{
                    background: "none",
                    border: "none",
                    color: "#9aa59a",
                    padding: 0,
                    fontSize: 21,
                  }}
                >
                  Thoughts
                </button>
              </div>

              {/* thin progress bar under tabs */}
              <div
                style={{ height: 6, background: "#e9ece8", borderRadius: 6 }}
              >
                <div
                  style={{
                    width: "50%",
                    height: "100%",
                    background: "#57752f",
                    borderRadius: 6,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Search / input row (below header) */}
          <div
            className="ask-section"
            style={{
              display: "flex",
              gap: 12,
              marginTop: 18,
              marginBottom: 22,
              alignItems: "center",
            }}
          >
            <input
              type="text"
              placeholder="Search or ask something..."
              className="ask-input"
              style={{
                flex: 1,
                padding: 12,
                borderRadius: 10,
                border: "1px solid #e3e7e2",
              }}
            />
            {/* small secondary ask for small screens (kept for UX) */}

            <button
              className="ask-btn border position-relative"
              onClick={() => setShowSort(!showSort)}
              style={{
                border: "none",
                borderRadius: 10,
                cursor: "pointer",
                position: "relative",
              }}
            >
              <img src={selectedSortIcon} alt="sort"  style={{
                width: 48,
                height: 48,
                objectFit: "contain",
                padding:"10px"
              }} />

              {showSort && (
              <div
                className="sort-dropdown"
                style={{
                  position: "absolute",
                  top: "110%",
                  right: 0,
                  background: "white",
                  borderRadius: 10,
                  boxShadow: "0 4px 10px rgba(0,0,0,0.12)",
                  padding: "10px 0",
                  zIndex: 20,
                  width: 180,
                }}
              >
                <div
                  className="sort-item text-start"
                  onClick={() => handleSort("recent")}
                  style={itemStyle}
                >
                    <img src={sort1} alt="sort" className="pb-1 pe-2"/>
                  Most Recent
                </div>
                <div
                  className="sort-item text-start"
                  onClick={() => handleSort("liked")}
                  style={itemStyle}
                >
                    <img src={sort2} alt="sort" className="pb-1 pe-2"/>
                  Most Liked
                </div>
                <div
                  className="sort-item text-start"
                  onClick={() => handleSort("replied")}
                  style={itemStyle}
                >
                    <img src={sort3} alt="sort" className="pb-1 pe-2"/>
                  Most Replied
                </div>
                <div
                  className="sort-item text-start"
                  onClick={() => handleSort("oldest")}
                  style={itemStyle}
                >
                    <img src={sort4} alt="sort" className="pb-1 pe-2"/>
                  Oldest
                </div>
              </div>
            )}
            </button>

            
          </div>
          {/* first user to ask question - priya singh */}
          <div className="d-flex align-items-center justify-content-between py-4 border-bottom flex-wrap">
            <span>
              <img
                src={user1}
                alt="user1"
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "1px solid #e7ebe7",
                }}
              />

              <span style={{ margin: 5, fontWeight: 700, color: "#2f6f2a" }}>
                Priya Singh
              </span>
            </span>
           <span
                className="bg-green text-light px-5 py-2 rounded border"
                style={{cursor:"pointer"}}
                onClick={() => setShowModal(true)}
                >
                Ask a Question
            </span>
            <AskQuestionModal
                show={showModal}
                handleClose={() => setShowModal(false)}
                icons={icons}
            />

          </div>

          {/* -------------------- Post -------------------- */}
          <div className="post mt-3" style={{ paddingBottom: 28 }}>
            <div
              className="post-header"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <img
                  src={admin}
                  alt="user1"
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: "1px solid #e7ebe7",
                  }}
                />
                <div>
                  <p style={{ margin: 0, fontWeight: 700 }}>Anonymus</p>
                  <p style={{ margin: 0, fontSize: 13, color: "#7a8079" }}>
                    5 days ago
                  </p>
                </div>
              </div>

              {/* three-dot menu */}
              <div style={{ paddingLeft: 12 }}>
                <button
                  aria-label="more"
                  style={{
                    background: "transparent",
                    border: "none",
                    fontSize: 20,
                    cursor: "pointer",
                    color: "#6b6f6a",
                  }}
                >
                  ⋮
                </button>
              </div>
            </div>

            {/* Question */}
            <div style={{ marginTop: 18 }}>
              <p style={{ margin: 0, fontWeight: 700 }}>
                Question: Can Ayurveda help with stress and mental health
                issues?
              </p>
              <p style={{ marginTop: 8, color: "#444", lineHeight: 1.6 }}>
                Explores the potential benefits of traditional Ayurvedic
                practices in managing stress and improving mental well-being,
                examining holistic approaches like herbal remedies, meditation,
                and lifestyle adjustments.
              </p>
            </div>

            {/* replies / view all */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: 12,
                color: "#7a8a75",
                fontSize: 14,
              }}
            >
              <div>Replies • 10 reply</div>
              <div style={{ color: "#2f6f2a", fontWeight: 700 }}>
                View All 9 Replies
              </div>
            </div>

            {/* Inner Reply Card (example shown) */}
            <div className="reply w-80 ms-auto">
              <div
                className="reply-card"
                style={{
                  background: "#eef9ec",
                  borderRadius: 12,
                  padding: 16,
                  marginTop: 16,
                  boxShadow: "inset 0 0 0 1px rgba(86,120,78,0.03)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    gap: 12,
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div
                    style={{ display: "flex", gap: 12, alignItems: "center" }}
                  >
                    <img
                      src={user2}
                      alt="admin"
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: "50%",
                        objectFit: "cover",
                        border: "2px solid rgba(87,117,61,0.08)",
                      }}
                    />
                    <div>
                      <p style={{ margin: 0, fontWeight: 700 }}>
                        Dr. Mathew Adams
                      </p>
                      <p style={{ margin: 0, fontSize: 13, color: "#7a8079" }}>
                        5 days ago
                      </p>
                    </div>
                  </div>

                  <div>
                    <button
                      aria-label="more-reply"
                      style={{
                        background: "transparent",
                        border: "none",
                        fontSize: 18,
                        cursor: "pointer",
                        color: "#6b6f6a",
                      }}
                    >
                      ⋮
                    </button>
                  </div>
                </div>

                <div style={{ marginTop: 12 }}>
                  <p style={{ margin: 0, fontWeight: 600, color: "#2f6f2a" }}>
                    Ans.
                  </p>
                  <p
                    style={{ marginTop: 8, color: "#394033", lineHeight: 1.6 }}
                  >
                    Ayurveda offers holistic approaches like herbal remedies,
                    lifestyle adjustments, and relaxation techniques to
                    alleviate stress and support mental well-being. It
                    emphasizes personalized care and natural methods to address
                    the root causes of mental health challenges, promoting
                    balance and harmony in mind and body.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    gap: 18,
                    marginTop: 12,
                    color: "#57752f",
                    fontWeight: 600,
                  }}
                >
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 6 }}
                  >
                    <img src={love} alt="love" /> 2
                  </div>
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 6 }}
                  >
                    <img src={talk} alt="talk" /> 10
                  </div>
                </div>
              </div>
              <hr />
              <div className="d-flex gap-3 text-secondary fw-semibold">
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <img src={like} alt="love" /> 23 Likes
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <img src={comment} alt="talk" /> 10 Reply
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <img src={save} alt="talk" /> 3 Saves
                </div>
              </div>
            </div>
            <hr />
            {/* Another short post preview (optional) */}
            <div
              style={{
                marginTop: 22,
                display: "flex",
                gap: 12,
                alignItems: "flex-start",
              }}
            >
              <img
                src={admin}
                alt="user2"
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "1px solid #e7ebe7",
                }}
              />
              <div>
                <p style={{ margin: 0, fontWeight: 700 }}>Anonymous</p>
                <p style={{ marginTop: 6, color: "#444" }}>
                  Question: Can Ayurveda help with stress and mental health
                  issues?
                </p>
                <p style={{ marginTop: 6, color: "#7a8079", fontSize: 13 }}>
                  5 days ago
                </p>
              </div>
            </div>
            {/* Inner Reply Card (example shown) */}
            <div className="reply w-80 ms-auto">
              <div
                className="reply-card"
                style={{
                  background: "#eef9ec",
                  borderRadius: 12,
                  padding: 16,
                  marginTop: 16,
                  boxShadow: "inset 0 0 0 1px rgba(86,120,78,0.03)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    gap: 12,
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div
                    style={{ display: "flex", gap: 12, alignItems: "center" }}
                  >
                    <img
                      src={user2}
                      alt="admin"
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: "50%",
                        objectFit: "cover",
                        border: "2px solid rgba(87,117,61,0.08)",
                      }}
                    />
                    <div>
                      <p style={{ margin: 0, fontWeight: 700 }}>
                        Dr. Mathew Adams
                      </p>
                      <p style={{ margin: 0, fontSize: 13, color: "#7a8079" }}>
                        5 days ago
                      </p>
                    </div>
                  </div>

                  <div>
                    <button
                      aria-label="more-reply"
                      style={{
                        background: "transparent",
                        border: "none",
                        fontSize: 18,
                        cursor: "pointer",
                        color: "#6b6f6a",
                      }}
                    >
                      ⋮
                    </button>
                  </div>
                </div>

                <div style={{ marginTop: 12 }}>
                  <p style={{ margin: 0, fontWeight: 600, color: "#2f6f2a" }}>
                    Ans.
                  </p>
                  <p
                    style={{ marginTop: 8, color: "#394033", lineHeight: 1.6 }}
                  >
                    Ayurveda offers holistic approaches like herbal remedies,
                    lifestyle adjustments, and relaxation techniques to
                    alleviate stress and support mental well-being. It
                    emphasizes personalized care and natural methods to address
                    the root causes of mental health challenges, promoting
                    balance and harmony in mind and body.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    gap: 18,
                    marginTop: 12,
                    color: "#57752f",
                    fontWeight: 600,
                  }}
                >
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 6 }}
                  >
                    <img src={love} alt="love" /> 2
                  </div>
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 6 }}
                  >
                    <img src={talk} alt="talk" /> 10
                  </div>
                </div>
              </div>
              <hr />
              <div className="d-flex gap-3 text-secondary fw-semibold">
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <img src={like} alt="love" /> 23 Likes
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <img src={comment} alt="talk" /> 10 Reply
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <img src={save} alt="talk" /> 3 Saves
                </div>
              </div>
            </div>
          </div>
          {/* end post */}
        </div>
      </div>
    </div>
  );
}

export default Forum;
