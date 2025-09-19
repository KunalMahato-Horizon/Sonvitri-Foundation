import React from "react";

export default function ImpactSummary() {
  return (
    <section style={{ 
      padding: "80px 20px", 
      backgroundColor: "#f8fbff",
      backgroundImage: "linear-gradient(to bottom, #f8fbff 0%, #e8f2ff 100%)",
      textAlign: "center",
      position: "relative"
    }}>
      {/* Decorative elements */}
      <div style={{
        position: "absolute",
        top: "30px",
        left: "5%",
        width: "80px",
        height: "80px",
        borderRadius: "50%",
        backgroundColor: "rgba(25, 118, 210, 0.1)",
        zIndex: 0
      }}></div>
      <div style={{
        position: "absolute",
        bottom: "40px",
        right: "10%",
        width: "60px",
        height: "60px",
        borderRadius: "50%",
        backgroundColor: "rgba(255, 152, 0, 0.1)",
        zIndex: 0
      }}></div>
      
      <div style={{
        maxWidth: "1000px",
        margin: "0 auto",
        position: "relative",
        zIndex: 1
      }}>
        <h2 style={{
          fontSize: "2.5rem",
          fontWeight: "700",
          color: "#1976d2",
          marginBottom: "50px",
          fontFamily: "'Montserrat', sans-serif",
          position: "relative",
          display: "inline-block"
        }}>
          Impact at a Glance
          <span style={{
            position: "absolute",
            bottom: "-10px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "80px",
            height: "4px",
            backgroundColor: "#ff9800",
            borderRadius: "2px"
          }}></span>
        </h2>

        {/* Impact Stats Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "30px",
          marginBottom: "50px"
        }}>
          {/* Food Drives */}
          <div style={{
            backgroundColor: "white",
            borderRadius: "12px",
            padding: "30px 20px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
            transition: "transform 0.3s ease"
          }} onMouseOver={(e) => {
            e.currentTarget.style.transform = "translateY(-5px)";
          }} onMouseOut={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
          }}>
            <div style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              backgroundColor: "rgba(255, 152, 0, 0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 20px",
              fontSize: "30px",
              color: "#ff9800"
            }}>
              🍎
            </div>
            <div style={{
              fontSize: "2.8rem",
              fontWeight: "800",
              color: "#1976d2",
              marginBottom: "10px"
            }}>
              50+
            </div>
            <div style={{
              color: "#455a64",
              fontWeight: "600",
              fontSize: "1.1rem"
            }}>
              Food Drives
            </div>
          </div>

          {/* Families Helped */}
          <div style={{
            backgroundColor: "white",
            borderRadius: "12px",
            padding: "30px 20px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
            transition: "transform 0.3s ease"
          }} onMouseOver={(e) => {
            e.currentTarget.style.transform = "translateY(-5px)";
          }} onMouseOut={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
          }}>
            <div style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              backgroundColor: "rgba(25, 118, 210, 0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 20px",
              fontSize: "30px",
              color: "#1976d2"
            }}>
              👨‍👩‍👧‍👦
            </div>
            <div style={{
              fontSize: "2.8rem",
              fontWeight: "800",
              color: "#1976d2",
              marginBottom: "10px"
            }}>
              100+
            </div>
            <div style={{
              color: "#455a64",
              fontWeight: "600",
              fontSize: "1.1rem"
            }}>
              Families Helped
            </div>
          </div>

          {/* Community Events */}
          <div style={{
            backgroundColor: "white",
            borderRadius: "12px",
            padding: "30px 20px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
            transition: "transform 0.3s ease"
          }} onMouseOver={(e) => {
            e.currentTarget.style.transform = "translateY(-5px)";
          }} onMouseOut={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
          }}>
            <div style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              backgroundColor: "rgba(76, 175, 80, 0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 20px",
              fontSize: "30px",
              color: "#4caf50"
            }}>
              🎉
            </div>
            <div style={{
              fontSize: "2.8rem",
              fontWeight: "800",
              color: "#1976d2",
              marginBottom: "10px"
            }}>
              20+
            </div>
            <div style={{
              color: "#455a64",
              fontWeight: "600",
              fontSize: "1.1rem"
            }}>
              Community Events
            </div>
          </div>

          {/* Meals Served */}
          <div style={{
            backgroundColor: "white",
            borderRadius: "12px",
            padding: "30px 20px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
            transition: "transform 0.3s ease"
          }} onMouseOver={(e) => {
            e.currentTarget.style.transform = "translateY(-5px)";
          }} onMouseOut={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
          }}>
            <div style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              backgroundColor: "rgba(255, 152, 0, 0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 20px",
              fontSize: "30px",
              color: "#ff9800"
            }}>
              🍽️
            </div>
            <div style={{
              fontSize: "2.8rem",
              fontWeight: "800",
              color: "#1976d2",
              marginBottom: "10px"
            }}>
              5,000+
            </div>
            <div style={{
              color: "#455a64",
              fontWeight: "600",
              fontSize: "1.1rem"
            }}>
              Meals Served
            </div>
          </div>
        </div>

        {/* Additional Impact Statement */}
        <div style={{
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "30px",
          maxWidth: "800px",
          margin: "0 auto",
          boxShadow: "0 5px 15px rgba(0,0,0,0.05)"
        }}>
          <p style={{
            fontSize: "1.2rem",
            color: "#455a64",
            lineHeight: "1.7",
            marginBottom: "0",
            fontStyle: "italic"
          }}>
            "Every number represents a life touched, a family supported, and a community strengthened. 
            Together, we're creating lasting change, one initiative at a time."
          </p>
        </div>

        {/* Call to Action */}
        <div style={{ marginTop: "40px" }}>
          <p style={{
            color: "#455a64",
            marginBottom: "20px",
            fontSize: "1.1rem"
          }}>
            Join us in expanding our impact and reaching even more community members in need.
          </p>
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
            boxShadow: "0 4px 6px rgba(25, 118, 210, 0.3)"
          }} onMouseOver={(e) => {
            e.target.style.backgroundColor = "#1565c0";
            e.target.style.transform = "translateY(-2px)";
            e.target.style.boxShadow = "0 6px 8px rgba(25, 118, 210, 0.4)";
          }} onMouseOut={(e) => {
            e.target.style.backgroundColor = "#1976d2";
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "0 4px 6px rgba(25, 118, 210, 0.3)";
          }}>
            Support Our Mission
          </button>
        </div>
      </div>
    </section>
  );
}