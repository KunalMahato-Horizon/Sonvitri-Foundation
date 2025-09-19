import React from "react";

export default function Vision() {
  return (
    <section style={{ 
      padding: "80px 20px", 
      backgroundColor: "#fff9f0",
      backgroundImage: "linear-gradient(to bottom, #fff9f0 0%, #ffeccc 100%)",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Decorative elements */}
      <div style={{
        position: "absolute",
        top: "50px",
        right: "-30px",
        width: "120px",
        height: "120px",
        borderRadius: "50%",
        backgroundColor: "rgba(255, 152, 0, 0.1)",
        zIndex: 0
      }}></div>
      <div style={{
        position: "absolute",
        bottom: "20px",
        left: "-40px",
        width: "100px",
        height: "100px",
        borderRadius: "50%",
        backgroundColor: "rgba(25, 118, 210, 0.1)",
        zIndex: 0
      }}></div>
      
      <div style={{
        maxWidth: "1000px",
        margin: "0 auto",
        position: "relative",
        zIndex: 1
      }}>
        <div style={{ textAlign: "center", marginBottom: "50px" }}>
          <h2 style={{
            fontSize: "2.5rem",
            fontWeight: "700",
            color: "#1976d2",
            marginBottom: "20px",
            fontFamily: "'Montserrat', sans-serif",
            position: "relative",
            display: "inline-block"
          }}>
            Our Vision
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
            fontSize: "1.3rem",
            color: "#455a64",
            lineHeight: "1.7",
            maxWidth: "800px",
            margin: "0 auto 30px"
          }}>
            We envision a community where everyone has access to basic necessities, care, and support. 
            Our goal is to inspire positive change and empower people through collective action.
          </p>
        </div>

        {/* Vision Elements */}
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "40px",
          marginBottom: "50px"
        }}>
          {/* Community Element */}
          <div style={{
            flex: "1",
            minWidth: "280px",
            maxWidth: "320px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center"
          }}>
            <div style={{
              width: "100px",
              height: "100px",
              borderRadius: "50%",
              backgroundColor: "rgba(25, 118, 210, 0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "20px",
              fontSize: "40px",
              color: "#1976d2"
            }}>
              🌍
            </div>
            <h3 style={{
              fontSize: "1.4rem",
              color: "#1976d2",
              marginBottom: "15px",
              fontFamily: "'Montserrat', sans-serif"
            }}>Inclusive Community</h3>
            <p style={{
              color: "#455a64",
              lineHeight: "1.6"
            }}>
              A society where no one is left behind and everyone has equal opportunities to thrive.
            </p>
          </div>

          {/* Empowerment Element */}
          <div style={{
            flex: "1",
            minWidth: "280px",
            maxWidth: "320px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center"
          }}>
            <div style={{
              width: "100px",
              height: "100px",
              borderRadius: "50%",
              backgroundColor: "rgba(255, 152, 0, 0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "20px",
              fontSize: "40px",
              color: "#ff9800"
            }}>
              💪
            </div>
            <h3 style={{
              fontSize: "1.4rem",
              color: "#1976d2",
              marginBottom: "15px",
              fontFamily: "'Montserrat', sans-serif"
            }}>Empowerment</h3>
            <p style={{
              color: "#455a64",
              lineHeight: "1.6"
            }}>
              Equipping individuals with resources and support to create sustainable change in their lives.
            </p>
          </div>

          {/* Collective Action Element */}
          <div style={{
            flex: "1",
            minWidth: "280px",
            maxWidth: "320px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center"
          }}>
            <div style={{
              width: "100px",
              height: "100px",
              borderRadius: "50%",
              backgroundColor: "rgba(76, 175, 80, 0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "20px",
              fontSize: "40px",
              color: "#4caf50"
            }}>
              🤝
            </div>
            <h3 style={{
              fontSize: "1.4rem",
              color: "#1976d2",
              marginBottom: "15px",
              fontFamily: "'Montserrat', sans-serif"
            }}>Collective Action</h3>
            <p style={{
              color: "#455a64",
              lineHeight: "1.6"
            }}>
              Harnessing the power of community to address challenges and create lasting solutions.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div style={{
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "30px",
          textAlign: "center",
          boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
          maxWidth: "700px",
          margin: "0 auto"
        }}>
          <h3 style={{
            fontSize: "1.5rem",
            color: "#1976d2",
            marginBottom: "15px",
            fontFamily: "'Montserrat', sans-serif"
          }}>Join Us in Realizing This Vision</h3>
          <p style={{
            color: "#455a64",
            lineHeight: "1.6",
            marginBottom: "20px"
          }}>
            Together, we can build a stronger, more compassionate community where everyone has the support they need to thrive.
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
            Get Involved
          </button>
        </div>
      </div>
    </section>
  );
}