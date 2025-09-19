import React from "react";

export default function HeroSection() {
  return (
    <section style={{ 
      padding: "100px 20px 80px", 
      textAlign: "center", 
      backgroundColor: "#fff3e0",
      backgroundImage: "linear-gradient(to bottom, #fff3e0 0%, #ffe0b2 100%)",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Decorative elements */}
      <div style={{
        position: "absolute",
        top: "-40px",
        left: "-40px",
        width: "150px",
        height: "150px",
        borderRadius: "50%",
        backgroundColor: "rgba(255, 152, 0, 0.1)",
        zIndex: 0
      }}></div>
      <div style={{
        position: "absolute",
        bottom: "-30px",
        right: "-30px",
        width: "120px",
        height: "120px",
        borderRadius: "50%",
        backgroundColor: "rgba(25, 118, 210, 0.1)",
        zIndex: 0
      }}></div>
      <div style={{
        position: "absolute",
        top: "30%",
        left: "15%",
        width: "50px",
        height: "50px",
        borderRadius: "50%",
        backgroundColor: "rgba(76, 175, 80, 0.1)",
        zIndex: 0
      }}></div>
      
      {/* Mini photo grid preview */}
      <div style={{
        position: "absolute",
        top: "40px",
        left: "10%",
        width: "80px",
        height: "80px",
        borderRadius: "8px",
        backgroundColor: "rgba(255, 255, 255, 0.7)",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        transform: "rotate(-5deg)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "24px",
        color: "#ff9800"
      }}>
        📸
      </div>
      
      <div style={{
        position: "absolute",
        bottom: "60px",
        right: "15%",
        width: "70px",
        height: "70px",
        borderRadius: "8px",
        backgroundColor: "rgba(255, 255, 255, 0.7)",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        transform: "rotate(3deg)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "20px",
        color: "#1976d2"
      }}>
        🌟
      </div>
      
      <div style={{ 
        position: "relative", 
        zIndex: 1, 
        maxWidth: "800px", 
        margin: "0 auto" 
      }}>
        <h1 style={{
          fontSize: "3.2rem",
          fontWeight: "800",
          color: "#1976d2",
          marginBottom: "20px",
          fontFamily: "'Montserrat', sans-serif",
          textShadow: "0 2px 4px rgba(0,0,0,0.05)"
        }}>
          Our <span style={{ color: "#ff9800" }}>Gallery</span>
        </h1>
        
        <p style={{
          fontSize: "1.4rem",
          color: "#455a64",
          marginBottom: "40px",
          lineHeight: "1.6",
          fontWeight: "400",
          maxWidth: "600px",
          margin: "0 auto 40px"
        }}>
          Capturing moments of hope, joy, and community impact from our events and initiatives.
        </p>
        
        {/* Quick Stats */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          flexWrap: "wrap",
          marginBottom: "40px"
        }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            backgroundColor: "rgba(255, 255, 255, 0.8)",
            borderRadius: "50px",
            padding: "10px 20px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.08)"
          }}>
            <span style={{ 
              fontSize: "1.5rem", 
              fontWeight: "bold", 
              color: "#1976d2",
              marginRight: "8px"
            }}>500+</span>
            <span style={{ color: "#455a64" }}>Memories</span>
          </div>
          
          <div style={{
            display: "flex",
            alignItems: "center",
            backgroundColor: "rgba(255, 255, 255, 0.8)",
            borderRadius: "50px",
            padding: "10px 20px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.08)"
          }}>
            <span style={{ 
              fontSize: "1.5rem", 
              fontWeight: "bold", 
              color: "#1976d2",
              marginRight: "8px"
            }}>50+</span>
            <span style={{ color: "#455a64" }}>Events</span>
          </div>
          
          <div style={{
            display: "flex",
            alignItems: "center",
            backgroundColor: "rgba(255, 255, 255, 0.8)",
            borderRadius: "50px",
            padding: "10px 20px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.08)"
          }}>
            <span style={{ 
              fontSize: "1.5rem", 
              fontWeight: "bold", 
              color: "#1976d2",
              marginRight: "8px"
            }}>100+</span>
            <span style={{ color: "#455a64" }}>Smiles</span>
          </div>
        </div>
        
        {/* Category Navigation */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "12px",
          marginBottom: "30px"
        }}>
          <button style={{
            padding: "10px 20px",
            backgroundColor: "#1976d2",
            color: "white",
            border: "none",
            borderRadius: "25px",
            fontSize: "0.9rem",
            fontWeight: "600",
            cursor: "pointer",
            transition: "all 0.3s ease"
          }} onMouseOver={(e) => {
            e.target.style.backgroundColor = "#1565c0";
            e.target.style.transform = "translateY(-2px)";
          }} onMouseOut={(e) => {
            e.target.style.backgroundColor = "#1976d2";
            e.target.style.transform = "translateY(0)";
          }}>
            All Photos
          </button>
          
          <button style={{
            padding: "10px 20px",
            backgroundColor: "rgba(255, 152, 0, 0.1)",
            color: "#ff9800",
            border: "none",
            borderRadius: "25px",
            fontSize: "0.9rem",
            fontWeight: "600",
            cursor: "pointer",
            transition: "all 0.3s ease"
          }} onMouseOver={(e) => {
            e.target.style.backgroundColor = "#ff9800";
            e.target.style.color = "white";
            e.target.style.transform = "translateY(-2px)";
          }} onMouseOut={(e) => {
            e.target.style.backgroundColor = "rgba(255, 152, 0, 0.1)";
            e.target.style.color = "#ff9800";
            e.target.style.transform = "translateY(0)";
          }}>
            Food Drives
          </button>
          
          <button style={{
            padding: "10px 20px",
            backgroundColor: "rgba(25, 118, 210, 0.1)",
            color: "#1976d2",
            border: "none",
            borderRadius: "25px",
            fontSize: "0.9rem",
            fontWeight: "600",
            cursor: "pointer",
            transition: "all 0.3s ease"
          }} onMouseOver={(e) => {
            e.target.style.backgroundColor = "#1976d2";
            e.target.style.color = "white";
            e.target.style.transform = "translateY(-2px)";
          }} onMouseOut={(e) => {
            e.target.style.backgroundColor = "rgba(25, 118, 210, 0.1)";
            e.target.style.color = "#1976d2";
            e.target.style.transform = "translateY(0)";
          }}>
            Community Events
          </button>
          
          <button style={{
            padding: "10px 20px",
            backgroundColor: "rgba(76, 175, 80, 0.1)",
            color: "#4caf50",
            border: "none",
            borderRadius: "25px",
            fontSize: "0.9rem",
            fontWeight: "600",
            cursor: "pointer",
            transition: "all 0.3s ease"
          }} onMouseOver={(e) => {
            e.target.style.backgroundColor = "#4caf50";
            e.target.style.color = "white";
            e.target.style.transform = "translateY(-2px)";
          }} onMouseOut={(e) => {
            e.target.style.backgroundColor = "rgba(76, 175, 80, 0.1)";
            e.target.style.color = "#4caf50";
            e.target.style.transform = "translateY(0)";
          }}>
            Volunteer Moments
          </button>
        </div>
        
        {/* Scroll Indicator */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginTop: "30px"
        }}>
          <span style={{
            color: "#1976d2",
            marginBottom: "10px",
            fontWeight: "500",
            fontSize: "0.9rem"
          }}>Browse our memories</span>
          <div style={{
            width: "30px",
            height: "50px",
            borderRadius: "15px",
            border: "2px solid #1976d2",
            display: "flex",
            justifyContent: "center",
            paddingTop: "10px"
          }}>
            <div style={{
              width: "4px",
              height: "10px",
              borderRadius: "2px",
              backgroundColor: "#1976d2",
              animation: "scroll 2s infinite"
            }}></div>
          </div>
        </div>
      </div>

      {/* CSS for scroll animation */}
      <style>
        {`
          @keyframes scroll {
            0% { transform: translateY(0); opacity: 1; }
            100% { transform: translateY(15px); opacity: 0; }
          }
        `}
      </style>
    </section>
  );
}