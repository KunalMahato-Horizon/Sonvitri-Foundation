import React from "react";

export default function HeroSection() {
  return (
    <section style={{ 
      padding: "80px 20px", 
      textAlign: "center", 
      backgroundColor: "#f0f7ff",
      backgroundImage: "linear-gradient(to bottom, #f0f7ff 0%, #e1eeff 100%)",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Decorative elements */}
      <div style={{
        position: "absolute",
        top: "-50px",
        left: "-50px",
        width: "200px",
        height: "200px",
        borderRadius: "50%",
        backgroundColor: "rgba(25, 118, 210, 0.1)",
        zIndex: 0
      }}></div>
      <div style={{
        position: "absolute",
        bottom: "-30px",
        right: "-30px",
        width: "150px",
        height: "150px",
        borderRadius: "50%",
        backgroundColor: "rgba(255, 152, 0, 0.1)",
        zIndex: 0
      }}></div>
      
      <div style={{ position: "relative", zIndex: 1, maxWidth: "800px", margin: "0 auto" }}>
        <h1 style={{
          fontSize: "2.8rem",
          fontWeight: "700",
          color: "#1976d2",
          marginBottom: "20px",
          fontFamily: "'Montserrat', sans-serif"
        }}>
          About <span style={{ color: "#ff9800" }}>Sonvitri Foundation</span>
        </h1>
        
        <p style={{
          fontSize: "1.4rem",
          color: "#455a64",
          marginBottom: "30px",
          lineHeight: "1.6",
          fontWeight: "400"
        }}>
          Empowering communities through sustainable change, one step at a time.
        </p>
        
        <div style={{
          display: "inline-flex",
          gap: "15px",
          flexWrap: "wrap",
          justifyContent: "center"
        }}>
          <button style={{
            padding: "12px 30px",
            backgroundColor: "#1976d2",
            color: "white",
            border: "none",
            borderRadius: "30px",
            fontSize: "1rem",
            fontWeight: "600",
            cursor: "pointer",
            transition: "all 0.3s ease",
            boxShadow: "0 4px 6px rgba(25, 118, 210, 0.2)"
          }} onMouseOver={(e) => {
            e.target.style.backgroundColor = "#1565c0";
            e.target.style.transform = "translateY(-2px)";
            e.target.style.boxShadow = "0 6px 8px rgba(25, 118, 210, 0.3)";
          }} onMouseOut={(e) => {
            e.target.style.backgroundColor = "#1976d2";
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "0 4px 6px rgba(25, 118, 210, 0.2)";
          }}>
            Our Story
          </button>
          
          <button style={{
            padding: "12px 30px",
            backgroundColor: "transparent",
            color: "#1976d2",
            border: "2px solid #1976d2",
            borderRadius: "30px",
            fontSize: "1rem",
            fontWeight: "600",
            cursor: "pointer",
            transition: "all 0.3s ease"
          }} onMouseOver={(e) => {
            e.target.style.backgroundColor = "rgba(25, 118, 210, 0.1)";
            e.target.style.transform = "translateY(-2px)";
          }} onMouseOut={(e) => {
            e.target.style.backgroundColor = "transparent";
            e.target.style.transform = "translateY(0)";
          }}>
            Our Impact
          </button>
        </div>
      </div>
    </section>
  );
}