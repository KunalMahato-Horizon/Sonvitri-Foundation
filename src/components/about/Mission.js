import React from "react";

export default function Mission() {
  return (
    <section style={{ 
      padding: "80px 20px", 
      backgroundColor: "white",
      position: "relative"
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "50px"
      }}>
        {/* Section Header */}
        <div style={{ textAlign: "center", maxWidth: "800px" }}>
          <h2 style={{
            fontSize: "2.5rem",
            fontWeight: "700",
            color: "#1976d2",
            marginBottom: "20px",
            fontFamily: "'Montserrat', sans-serif",
            position: "relative",
            display: "inline-block"
          }}>
            Our Mission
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
            lineHeight: "1.6",
            marginBottom: "30px"
          }}>
            Our mission is to provide support to the needy and make a positive impact in our community 
            through food drives, events, and donations.
          </p>
        </div>

        {/* Mission Cards */}
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "30px",
          width: "100%"
        }}>
          {/* Food Drives Card */}
          <div style={{
            flex: "1",
            minWidth: "300px",
            maxWidth: "350px",
            backgroundColor: "#f8fbff",
            borderRadius: "12px",
            padding: "30px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
            textAlign: "center"
          }} onMouseOver={(e) => {
            e.currentTarget.style.transform = "translateY(-5px)";
            e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.12)";
          }} onMouseOut={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 5px 15px rgba(0,0,0,0.08)";
          }}>
            <div style={{
              width: "70px",
              height: "70px",
              backgroundColor: "rgba(255, 152, 0, 0.15)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 20px",
              fontSize: "30px",
              color: "#ff9800"
            }}>
              🍎
            </div>
            <h3 style={{
              fontSize: "1.5rem",
              color: "#1976d2",
              marginBottom: "15px",
              fontFamily: "'Montserrat', sans-serif"
            }}>Food Drives</h3>
            <p style={{
              color: "#455a64",
              lineHeight: "1.6"
            }}>
              We organize regular food collection and distribution events to ensure no one in our community goes hungry.
            </p>
          </div>

          {/* Community Events Card */}
          <div style={{
            flex: "1",
            minWidth: "300px",
            maxWidth: "350px",
            backgroundColor: "#f8fbff",
            borderRadius: "12px",
            padding: "30px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
            textAlign: "center"
          }} onMouseOver={(e) => {
            e.currentTarget.style.transform = "translateY(-5px)";
            e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.12)";
          }} onMouseOut={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 5px 15px rgba(0,0,0,0.08)";
          }}>
            <div style={{
              width: "70px",
              height: "70px",
              backgroundColor: "rgba(25, 118, 210, 0.15)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 20px",
              fontSize: "30px",
              color: "#1976d2"
            }}>
              👨‍👩‍👧‍👦
            </div>
            <h3 style={{
              fontSize: "1.5rem",
              color: "#1976d2",
              marginBottom: "15px",
              fontFamily: "'Montserrat', sans-serif"
            }}>Community Events</h3>
            <p style={{
              color: "#455a64",
              lineHeight: "1.6"
            }}>
              We host events that bring people together, foster connections, and address community needs through collective action.
            </p>
          </div>

          {/* Donations Card */}
          <div style={{
            flex: "1",
            minWidth: "300px",
            maxWidth: "350px",
            backgroundColor: "#f8fbff",
            borderRadius: "12px",
            padding: "30px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
            textAlign: "center"
          }} onMouseOver={(e) => {
            e.currentTarget.style.transform = "translateY(-5px)";
            e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.12)";
          }} onMouseOut={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 5px 15px rgba(0,0,0,0.08)";
          }}>
            <div style={{
              width: "70px",
              height: "70px",
              backgroundColor: "rgba(76, 175, 80, 0.15)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 20px",
              fontSize: "30px",
              color: "#4caf50"
            }}>
              ❤️
            </div>
            <h3 style={{
              fontSize: "1.5rem",
              color: "#1976d2",
              marginBottom: "15px",
              fontFamily: "'Montserrat', sans-serif"
            }}>Donations</h3>
            <p style={{
              color: "#455a64",
              lineHeight: "1.6"
            }}>
              Your generous contributions enable us to expand our reach and help more people in need throughout our community.
            </p>
          </div>
        </div>

        {/* Impact Stats */}
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "40px",
          width: "100%",
          marginTop: "30px"
        }}>
          <div style={{ textAlign: "center" }}>
            <div style={{
              fontSize: "2.5rem",
              fontWeight: "700",
              color: "#1976d2",
              marginBottom: "10px"
            }}>5,000+</div>
            <div style={{ color: "#455a64" }}>Meals Provided</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{
              fontSize: "2.5rem",
              fontWeight: "700",
              color: "#1976d2",
              marginBottom: "10px"
            }}>200+</div>
            <div style={{ color: "#455a64" }}>Events Hosted</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{
              fontSize: "2.5rem",
              fontWeight: "700",
              color: "#1976d2",
              marginBottom: "10px"
            }}>1,200+</div>
            <div style={{ color: "#455a64" }}>Families Helped</div>
          </div>
        </div>
      </div>
    </section>
  );
}