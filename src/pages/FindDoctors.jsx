import React, { useState, useMemo } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import doctors from '../assets/doctors.png.png'
import "./FindDoctors.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

// sample doctor images (replace with your assets)
const avatar =
  "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=600&q=80&auto=format&fit=crop";

const sampleDoctors = [
  {
    id: 1,
    name: "Dr. Anjali Sharma",
    specialty: "Ayurvedic Physician",
    location: "Mumbai",
    rating: 4.8,
    reviews: 124,
    experience: 12,
    fee: 350,
    img: avatar,
  },
  {
    id: 2,
    name: "Dr. Rohan Verma",
    specialty: "Diet & Nutrition",
    location: "Pune",
    rating: 4.6,
    reviews: 98,
    experience: 8,
    fee: 300,
    img: avatar,
  },
  {
    id: 3,
    name: "Dr. Meera Nair",
    specialty: "Mental Wellness",
    location: "Bengaluru",
    rating: 4.9,
    reviews: 210,
    experience: 15,
    fee: 450,
    img: avatar,
  },
  {
    id: 4,
    name: "Dr. Arjun Patel",
    specialty: "Skin (Dermatology)",
    location: "Ahmedabad",
    rating: 4.5,
    reviews: 64,
    experience: 9,
    fee: 320,
    img: avatar,
  },
  {
    id: 5,
    name: "Dr. Kavita Rao",
    specialty: "Women’s Health",
    location: "Chennai",
    rating: 4.7,
    reviews: 134,
    experience: 11,
    fee: 380,
    img: avatar,
  },
  {
    id: 6,
    name: "Dr. Sameer Gupta",
    specialty: "General Physician",
    location: "Delhi",
    rating: 4.4,
    reviews: 54,
    experience: 6,
    fee: 250,
    img: avatar,
  },
];

export default function FindDoctors() {
  // hooks
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [sortBy, setSortBy] = useState("relevance");
  const [page, setPage] = useState(1);
  const perPage = 4;

  // derive filtered list
  const filtered = useMemo(() => {
    let arr = sampleDoctors;

    // simple search in name/specialty
    if (query.trim()) {
      const q = query.toLowerCase();
      arr = arr.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.specialty.toLowerCase().includes(q)
      );
    }

    if (location.trim()) {
      const loc = location.toLowerCase();
      arr = arr.filter((d) => d.location.toLowerCase().includes(loc));
    }

    if (specialty) {
      arr = arr.filter(
        (d) => d.specialty.toLowerCase() === specialty.toLowerCase()
      );
    }

    // sort
    if (sortBy === "rating") {
      arr = [...arr].sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "experience") {
      arr = [...arr].sort((a, b) => b.experience - a.experience);
    } else if (sortBy === "fee-low") {
      arr = [...arr].sort((a, b) => a.fee - b.fee);
    }

    return arr;
  }, [query, location, specialty, sortBy]);

  const total = filtered.length;
  const pages = Math.max(1, Math.ceil(total / perPage));
  const visible = filtered.slice((page - 1) * perPage, page * perPage);

  // unique specialties for filter dropdown
  const specialties = [
    ...new Set(sampleDoctors.map((d) => d.specialty)),
  ].sort();

  return (
    <div className="bg-cream pt-5">
    <Header/>
    <div class="container-fluid bg-light py-5">
  <div class="container py-4">

    <div class="row align-items-center">

      <div class="col-lg-6 col-md-12 mb-5 pe-lg-5">

        <p class="text-muted mb-1">Namaste, Welcome to Amrutam</p>

        <h1 class="fw-semibold mb-3">
          Find Doctors – <span class="text-success">At Amrutam Ayurveda</span>
        </h1>

        <p class="text-secondary mb-4">
          Connect with more patients, set your own schedule,  
          and grow your Ayurvedic practice effortlessly.
           Connect with more patients, set your own schedule,  
          and grow your Ayurvedic practice effortlessly.
        </p>

        <button class="btn btn-success px-4 py-2 mb-4">
          Join Now
        </button>

        <div class="d-flex gap-5 mt-3">

          <div>
            <h4 class="fw-semibold mb-0">500+</h4>
            <small class="text-muted">Average Active Users</small>
          </div>

          <div>
            <h4 class="fw-semibold mb-0">40+</h4>
            <small class="text-muted">Average daily <br />free calls</small>
          </div>

        </div>

      </div>

      <div class="col-lg-6 col-md-12 text-center">
        <img 
          src={doctors} 
          class="img-fluid"
          alt="doctors banner"
        />
      </div>

    </div>

  </div>
</div>

    <div className="container my-5">
      <div className="row g-4">
        {/* LEFT: Search + filters */}
        <div className="col-lg-4">
          <div className="p-4 rounded border-green bg-white shadow-sm">
            <h4 className="fw-semibold text-green">Find Doctors</h4>
            <p className="text-gray small mb-3">
              Search Ayurvedic doctors, specialists and consultants near you
            </p>

            <div className="mb-3">
              <label className="form-label small text-gray">Search</label>
              <input
                className="form-control"
                placeholder="Doctor name or specialty"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
              />
            </div>

            <div className="mb-3">
              <label className="form-label small text-gray">Location</label>
              <input
                className="form-control"
                placeholder="City or locality"
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  setPage(1);
                }}
              />
            </div>

            <div className="mb-3">
              <label className="form-label small text-gray">Specialty</label>
              <select
                className="form-select"
                value={specialty}
                onChange={(e) => {
                  setSpecialty(e.target.value);
                  setPage(1);
                }}
              >
                <option value="">All specialties</option>
                {specialties.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label small text-gray">Sort by</label>
              <select
                className="form-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="relevance">Relevance</option>
                <option value="rating">Top rated</option>
                <option value="experience">Most experienced</option>
                <option value="fee-low">Fee: low to high</option>
              </select>
            </div>

            <div className="d-grid gap-2">
              <button
                className="btn btn-outline-success"
                onClick={() => {
                  setQuery("");
                  setLocation("");
                  setSpecialty("");
                  setSortBy("relevance");
                }}
              >
                Reset Filters
              </button>
              <button
                className="btn bg-green text-white"
                onClick={() => {
                  setPage(1);
                }}
              >
                Apply
              </button>
            </div>
            {/* small info card */}
          <div className="mt-5 p-3 rounded bg-peach border-green">
            <h6 className="mb-1 text-green">Need help choosing?</h6>
            <p className="text-gray small mb-0">
              Call our Ayurveda helpline or book a free 5-min consultation to
              find the right expert.
            </p>
          </div>
          </div>

          
        </div>

        {/* RIGHT: Results */}
        <div className="col-lg-8">
          <div className="d-flex align-items-center justify-content-between mb-3">
            <div>
              <h5 className="mb-0">Available Doctors</h5>
              <small className="text-gray">{total} results</small>
            </div>

            <div className="d-flex gap-2 align-items-center">
              <div className="d-none d-md-block text-gray small">View:</div>
              <button className="btn btn-sm btn-outline-secondary">Grid</button>
              <button className="btn btn-sm btn-outline-secondary">List</button>
            </div>
          </div>

          {/* cards grid */}
          <div className="row g-3">
            {visible.map((d) => (
              <div key={d.id} className="col-12 col-md-6">
                <div className="card h-100 rounded-16 border-0 shadow-sm">
                  <div className="card-body d-flex gap-3">
                    <img
                      src={d.img}
                      alt={d.name}
                      className="rounded-circle doctor-avatar"
                    />
                    <div className="flex-grow-1">
                      <div className="d-flex justify-content-between align-items-start">
                        <div>
                          <h6 className="mb-1 fw-semibold">{d.name}</h6>
                          <div className="small text-green">{d.specialty}</div>
                          <div className="small text-gray">{d.location}</div>
                        </div>
                        <div className="text-end">
                          <div className="badge bg-peach text-green">
                            ₹{d.fee}
                          </div>
                          <div className="small text-gray mt-2">
                            {d.experience} yrs
                          </div>
                        </div>
                      </div>

                      <div className="d-flex justify-content-between align-items-end mt-3">
                        <div>
                          <div className="text-warning small">
                            {"★".repeat(Math.round(d.rating))}{" "}
                            <span className="text-gray">({d.reviews})</span>
                          </div>
                        </div>

                        <div className="d-flex gap-2">
                          <button className="btn btn-outline-success btn-sm">
                            View
                          </button>
                          <button className="btn bg-green text-white btn-sm">
                            Book
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* no results */}
            {visible.length === 0 && (
              <div className="col-12">
                <div className="p-4 rounded about-card text-center">
                  <h6 className="text-gray">No doctors found</h6>
                  <p className="small text-gray">
                    Try adjusting filters or contact support for assistance.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* pagination / load more */}
          <div className="d-flex justify-content-between align-items-center mt-4">
            <div>
              <small className="text-gray">
                Showing {(page - 1) * perPage + 1} -{" "}
                {Math.min(page * perPage, total)} of {total}
              </small>
            </div>

            <div>
              <nav>
                <ul className="pagination mb-0">
                  <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
                    <button
                      className="page-link"
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                    >
                      Prev
                    </button>
                  </li>

                  {Array.from({ length: pages }).map((_, i) => (
                    <li
                      key={i}
                      className={`page-item ${page === i + 1 ? "active" : ""}`}
                    >
                      <button className="page-link" onClick={() => setPage(i + 1)}>
                        {i + 1}
                      </button>
                    </li>
                  ))}

                  <li className={`page-item ${page === pages ? "disabled" : ""}`}>
                    <button
                      className="page-link"
                      onClick={() => setPage((p) => Math.min(pages, p + 1))}
                    >
                      Next
                    </button>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
    <Footer/>
    </div>
  );
}
