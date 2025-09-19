import React from "react";

export default function HeroSection() {
  return (
    <section style={{ 
      padding: "100px 20px 80px", 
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
      <div style={{
        position: "absolute",
        top: "40%",
        left: "10%",
        width: "40px",
        height: "40px",
        borderRadius: "50%",
        backgroundColor: "rgba(76, 175, 80, 0.1)",
        zIndex: 0
      }}></div>
      
      <div style={{ 
        position: "relative", 
        zIndex: 1, 
        maxWidth: "800px", 
        margin: "0 auto" 
      }}>
        <h1 style={{
          fontSize: "3rem",
          fontWeight: "800",
          color: "#1976d2",
          marginBottom: "20px",
          fontFamily: "'Montserrat', sans-serif",
          textShadow: "0 2px 4px rgba(0,0,0,0.05)"
        }}>
          Our <span style={{ color: "#ff9800" }}>Work</span>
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
          Discover how Sonvitri Foundation is creating lasting change and making a difference in our community.
        </p>
        
        {/* Impact Preview */}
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
              fontSize: "1.8rem", 
              fontWeight: "bold", 
              color: "#1976d2",
              marginRight: "8px"
            }}>5,000+</span>
            <span style={{ color: "#455a64" }}>Meals Served</span>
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
              fontSize: "1.8rem", 
              fontWeight: "bold", 
              color: "#1976d2",
              marginRight: "8px"
            }}>200+</span>
            <span style={{ color: "#455a64" }}>Events Held</span>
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
              fontSize: "1.8rem", 
              fontWeight: "bold", 
              color: "#1976d2",
              marginRight: "8px"
            }}>1,200+</span>
            <span style={{ color: "#455a64" }}>Families Helped</span>
          </div>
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
            fontWeight: "500"
          }}>Explore our projects</span>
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