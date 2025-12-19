import React from "react";
import "../service.css";

const Service = () => {
  const services = [
    {
      title: "📖 Book Rentals",
      description:
        "Rent books at affordable prices and return at your convenience.",
    },
    {
      title: "💻 E-Book Access",
      description: "Get instant access to a wide range of e-books online.",
    },
    {
      title: "🔍 Book Recommendations",
      description:
        "Personalized book suggestions based on your reading history.",
    },
    {
      title: "🎤 Author Events",
      description: "Attend virtual or in-person events with popular authors.",
    },
  ];
  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold display-5">Our Services</h2>
        <p className="text-muted fs-5">
          Explore the services we offer to enhance your reading experience.
        </p>
      </div>
      <div className="row g-4 justify-content-center">
        {services.map((service, index) => (
          <div key={index} className="col-md-6 col-lg-3">
            <div className="service-card h-100 p-4 text-center shadow-hover">
              <h3 className="mb-3">{service.title}</h3>
              <p className="text-muted">{service.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Service;
