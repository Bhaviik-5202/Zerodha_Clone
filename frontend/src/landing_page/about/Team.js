import React from "react";
import { Link } from "react-router-dom";

const TEAM_MEMBERS = [
  {
    id: "nikhil",
    name: "Nikhil Kamath",
    title: "Co-founder & CFO",
    img: "/media/NikhilKamath.jpg",
  },
  {
    id: "kailash",
    name: "Dr. Kailash Nadh",
    title: "CTO",
    img: "/media/KailashNadh.jpg",
  },
  {
    id: "venu",
    name: "Venu Madhav",
    title: "COO",
    img: "/media/VenuMadhav.jpg",
  },
  {
    id: "seema",
    name: "Seema Patil",
    title: "Director",
    img: "/media/SeemaPatil.jpg",
  },
  {
    id: "karthik",
    name: "Karthik Rangappa",
    title: "Chief of Education",
    img: "/media/KarthikRangappa.jpg",
  },
  {
    id: "austin",
    name: "Austin Prakesh",
    title: "Director",
    img: "/media/AustinPrakesh.jpg",
  },
];




function Team() {

  return (
    <div className="container py-5">
      <div className="row p-3 mt-5 border-top">
        <h1 className="text-center fw-normal text-dark fs-2 mb-5">People</h1>
      </div>

      <div className="row p-3 text-muted justify-content-center align-items-center g-5" style={{ lineHeight: "1.8", fontSize: "1.05rem" }}>
        <div className="col-lg-6 text-center pe-lg-5">
          <img
            src="media/nithinKamath.jpg"
            className="img-fluid mb-4"
            style={{ borderRadius: "50%", width: "100%", maxWidth: "230px", filter: "grayscale(100%)" }}
            alt="Nithin Kamath"
          />
          <h4 className="fw-semibold text-dark mb-1">Nithin Kamath</h4>
          <p className="text-muted small">Founder, CEO</p>
        </div>

        <div className="col-lg-6 ps-lg-5">
          <p>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>
          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p>Playing basketball is his zen.</p>
          <p className="mb-0">
            Connect on{" "}
            <Link to="/" className="text-primary text-decoration-none">
              Homepage
            </Link>{" "}
            /{" "}
            <a
              href="https://tradingqna.com/"
              target="_blank"
              rel="noreferrer"
              className="text-primary text-decoration-none"
            >
              TradingQ&amp;A
            </a>{" "}
            /{" "}
            <a
              href="https://x.com/Nithin0dha"
              target="_blank"
              rel="noreferrer"
              className="text-primary text-decoration-none"
            >
              Twitter
            </a>
          </p>
        </div>
      </div>

      <div className="row g-5 mt-5 pt-5 border-top justify-content-center">
        {TEAM_MEMBERS.map((member) => (
          <div key={member.id} className="col-lg-4 col-md-6 col-sm-12 text-center mb-4">
            <img
              className="rounded-circle mb-3"
              src={member.img}
              style={{ width: "100%", maxWidth: "180px" }}
              alt={member.name}
            />
            <h5 className="fw-semibold text-dark mb-1">{member.name}</h5>
            <p className="text-muted small mb-2">{member.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Team;
