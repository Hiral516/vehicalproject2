
import React from "react";

function About() {
  return (
    <div style={{
      fontFamily: "Arial, sans-serif",
      background: "#f4f8ff",
      color: "#24364b",
      minHeight: "100vh"
    }}>

      {/* Hero Section */}
      <div style={{
        background: "linear-gradient(135deg, #0756a5, #168de0)",
        color: "white",
        textAlign: "center",
        padding: "65px 20px"
      }}>
        <h1 style={{ fontSize: "40px", margin: "0 0 15px" }}>
          About AutoCare
        </h1>
        <p style={{ fontSize: "18px" }}>
          Your Trusted Partner for Vehicle Care
        </p>
      </div>

      {/* About Section */}
      <div style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "35px",
        padding: "50px 8%"
      }}>

        <div style={{ flex: "1", minWidth: "280px" }}>
          <h2 style={{ color: "#0756a5" }}>Who We Are</h2>
          <p style={{ lineHeight: "1.8" }}>
            AutoCare is a Vehicle Service Management System
            designed to make vehicle maintenance simple and easy.
            Customers can register vehicles, book service
            appointments and manage their service records.
          </p>

          <h2 style={{ color: "#0756a5" }}>Our Mission</h2>
          <p style={{ lineHeight: "1.8" }}>
            Our mission is to provide a simple, reliable and
            convenient platform for managing vehicle services.
          </p>

          <h2 style={{ color: "#0756a5" }}>Our Vision</h2>
          <p style={{ lineHeight: "1.8" }}>
            Our vision is to make vehicle servicing easier
            through technology and quality customer service.
          </p>
        </div>

        <div style={{ flex: "1", minWidth: "280px" }}>
          <img
            src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3"
            alt="Vehicle Service Center"
            style={{
              width: "100%",
              borderRadius: "15px",
              boxShadow: "0 5px 20px #0002"
            }}
          />
        </div>
      </div>

      {/* Features Section */}
      <div style={{ textAlign: "center", padding: "35px 8%" }}>
        <h2 style={{ color: "#0756a5" }}>
          Why Choose AutoCare?
        </h2>

        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          marginTop: "30px"
        }}>

          {[
            ["Easy Booking", "Book vehicle service appointments easily."],
            ["Vehicle Management", "Manage your registered vehicles."],
            ["Service Records", "Track your vehicle service history."]
          ].map((item, index) => (
            <div key={index} style={{
              flex: "1",
              minWidth: "200px",
              background: "white",
              padding: "25px",
              borderRadius: "12px",
              boxShadow: "0 4px 15px #0001"
            }}>
              <h3 style={{ color: "#0875c9" }}>
                {item[0]}
              </h3>
              <p style={{ lineHeight: "1.6" }}>
                {item[1]}
              </p>
            </div>
          ))}

        </div>
      </div>

      
    </div>
  );
}

export default About;
