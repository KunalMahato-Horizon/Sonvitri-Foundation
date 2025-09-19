import React from "react";

export default function Team() {
  return (
    <section style={{ 
      padding: "80px 20px", 
      backgroundColor: "#f8fbff",
      backgroundImage: "linear-gradient(to bottom, #f8fbff 0%, #e8f2ff 100%)",
      position: "relative"
    }}>
      {/* Decorative elements */}
      <div style={{
        position: "absolute",
        top: "50px",
        left: "-30px",
        width: "120px",
        height: "120px",
        borderRadius: "50%",
        backgroundColor: "rgba(25, 118, 210, 0.1)",
        zIndex: 0
      }}></div>
      <div style={{
        position: "absolute",
        bottom: "30px",
        right: "-40px",
        width: "100px",
        height: "100px",
        borderRadius: "50%",
        backgroundColor: "rgba(255, 152, 0, 0.1)",
        zIndex: 0
      }}></div>
      
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        position: "relative",
        zIndex: 1
      }}>
        {/* Section Header */}
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <h2 style={{
            fontSize: "2.5rem",
            fontWeight: "700",
            color: "#1976d2",
            marginBottom: "20px",
            fontFamily: "'Montserrat', sans-serif",
            position: "relative",
            display: "inline-block"
          }}>
            Meet Our Team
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
          <p style={{
            fontSize: "1.2rem",
            color: "#455a64",
            lineHeight: "1.7",
            maxWidth: "800px",
            margin: "0 auto 30px"
          }}>
            Our team is small but passionate. We currently rely on friends and volunteers to support our events 
            and activities, and we're always looking for more people who want to help make a difference.
          </p>
        </div>

        {/* Team Members */}
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "40px",
          marginBottom: "60px"
        }}>
          {/* Team Member 1 */}
          <div style={{
            flex: "1",
            minWidth: "250px",
            maxWidth: "300px",
            backgroundColor: "white",
            borderRadius: "12px",
            padding: "30px 25px",
            textAlign: "center",
            boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
            transition: "transform 0.3s ease, box-shadow 0.3s ease"
          }} onMouseOver={(e) => {
            e.currentTarget.style.transform = "translateY(-5px)";
            e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.12)";
          }} onMouseOut={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 5px 15px rgba(0,0,0,0.08)";
          }}>
            <div style={{
              width: "120px",
              height: "120px",
              borderRadius: "50%",
              backgroundColor: "#e3f2fd",
              margin: "0 auto 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "50px",
              color: "#1976d2",
              overflow: "hidden"
            }}>
              👤
            </div>
            <h3 style={{
              fontSize: "1.4rem",
              color: "#1976d2",
              marginBottom: "8px",
              fontFamily: "'Montserrat', sans-serif"
            }}>Team Member</h3>
            <p style={{
              color: "#ff9800",
              fontWeight: "600",
              marginBottom: "15px",
              fontSize: "0.95rem"
            }}>Co-Founder & Director</p>
            <p style={{
              color: "#455a64",
              lineHeight: "1.6",
              fontSize: "0.95rem"
            }}>
              Passionate about community development and making a lasting impact through sustainable initiatives.
            </p>
          </div>

          {/* Team Member 2 */}
          <div style={{
            flex: "1",
            minWidth: "250px",
            maxWidth: "300px",
            backgroundColor: "white",
            borderRadius: "12px",
            padding: "30px 25px",
            textAlign: "center",
            boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
            transition: "transform 0.3s ease, box-shadow 0.3s ease"
          }} onMouseOver={(e) => {
            e.currentTarget.style.transform = "translateY(-5px)";
            e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.12)";
          }} onMouseOut={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 5px 15px rgba(0,0,0,0.08)";
          }}>
            <div style={{
              width: "120px",
              height: "120px",
              borderRadius: "50%",
              backgroundColor: "#fff3e0",
              margin: "0 auto 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "50px",
              color: "#ff9800",
              overflow: "hidden"
            }}>
              👤
            </div>
            <h3 style={{
              fontSize: "1.4rem",
              color: "#1976d2",
              marginBottom: "8px",
              fontFamily: "'Montserrat', sans-serif"
            }}>Team Member</h3>
            <p style={{
              color: "#ff9800",
              fontWeight: "600",
              marginBottom: "15px",
              fontSize: "0.95rem"
            }}>Volunteer Coordinator</p>
            <p style={{
              color: "#455a64",
              lineHeight: "1.6",
              fontSize: "0.95rem"
            }}>
              Dedicated to organizing our amazing volunteers and ensuring every event runs smoothly.
            </p>
          </div>

          {/* Team Member 3 */}
          <div style={{
            flex: "1",
            minWidth: "250px",
            maxWidth: "300px",
            backgroundColor: "white",
            borderRadius: "12px",
            padding: "30px 25px",
            textAlign: "center",
            boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
            transition: "transform 0.3s ease, box-shadow 0.3s ease"
          }} onMouseOver={(e) => {
            e.currentTarget.style.transform = "translateY(-5px)";
            e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.12)";
          }} onMouseOut={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 5px 15px rgba(0,0,0,0.08)";
          }}>
            <div style={{
              width: "120px",
              height: "120px",
              borderRadius: "50%",
              backgroundColor: "#e8f5e9",
              margin: "0 auto 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "50px",
              color: "#4caf50",
              overflow: "hidden"
            }}>
              👤
            </div>
            <h3 style={{
              fontSize: "1.4rem",
              color: "#1976d2",
              marginBottom: "8px",
              fontFamily: "'Montserrat', sans-serif"
            }}>Team Member</h3>
            <p style={{
              color: "#ff9800",
              fontWeight: "600",
              marginBottom: "15px",
              fontSize: "0.95rem"
            }}>Community Outreach</p>
            <p style={{
              color: "#455a64",
              lineHeight: "1.6",
              fontSize: "0.95rem"
            }}>
              Building connections with local communities and partners to maximize our impact.
            </p>
          </div>
        </div>

        {/* Volunteers Section */}
        <div style={{
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "40px",
          textAlign: "center",
          maxWidth: "800px",
          margin: "0 auto 40px",
          boxShadow: "0 5px 15px rgba(0,0,0,0.05)"
        }}>
          <h3 style={{
            fontSize: "1.8rem",
            color: "#1976d2",
            marginBottom: "20px",
            fontFamily: "'Montserrat', sans-serif"
          }}>Our Amazing Volunteers</h3>
          <p style={{
            color: "#455a64",
            lineHeight: "1.7",
            marginBottom: "25px"
          }}>
            Though our core team is small, we're supported by dozens of dedicated volunteers who donate 
            their time and skills to make our mission possible. They are the heart of our organization.
          </p>
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            backgroundColor: "#f5f5f5",
            borderRadius: "30px",
            padding: "10px 25px",
            marginBottom: "15px"
          }}>
            <span style={{ 
              fontSize: "1.2rem", 
              fontWeight: "bold", 
              color: "#1976d2",
              marginRight: "10px"
            }}>50+</span>
            <span style={{ color: "#455a64" }}>Active Volunteers</span>
          </div>
        </div>

        {/* Call to Action */}
        <div style={{ textAlign: "center" }}>
          <h3 style={{
            fontSize: "1.5rem",
            color: "#1976d2",
            marginBottom: "20px",
            fontFamily: "'Montserrat', sans-serif"
          }}>Want to Join Our Team?</h3>
          <p style={{
            color: "#455a64",
            lineHeight: "1.6",
            marginBottom: "25px",
            maxWidth: "600px",
            margin: "0 auto 25px"
          }}>
            We're always looking for passionate individuals who want to make a difference in their community.
          </p>
          <button style={{
            padding: "12px 30px",
            backgroundColor: "#ff9800",
            color: "white",
            border: "none",
            borderRadius: "30px",
            fontSize: "1rem",
            fontWeight: "600",
            cursor: "pointer",
            transition: "all 0.3s ease",
            boxShadow: "0 4px 6px rgba(255, 152, 0, 0.3)"
          }} onMouseOver={(e) => {
            e.target.style.backgroundColor = "#f57c00";
            e.target.style.transform = "translateY(-2px)";
            e.target.style.boxShadow = "0 6px 8px rgba(255, 152, 0, 0.4)";
          }} onMouseOut={(e) => {
            e.target.style.backgroundColor = "#ff9800";
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "0 4px 6px rgba(255, 152, 0, 0.3)";
          }}>
            Become a Volunteer
          </button>
        </div>
      </div>
    </section>
  );
}