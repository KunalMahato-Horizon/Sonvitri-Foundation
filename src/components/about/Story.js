import React from "react";

export default function Story() {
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
        alignItems: "center"
      }}>
        {/* Section Header */}
        <div style={{ textAlign: "center", marginBottom: "60px", maxWidth: "800px" }}>
          <h2 style={{
            fontSize: "2.5rem",
            fontWeight: "700",
            color: "#1976d2",
            marginBottom: "20px",
            fontFamily: "'Montserrat', sans-serif",
            position: "relative",
            display: "inline-block"
          }}>
            Our Story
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
            marginBottom: "10px"
          }}>
            Every great movement begins with a simple idea and passionate people.
          </p>
        </div>

        {/* Timeline */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "100%",
          maxWidth: "900px",
          marginBottom: "50px"
        }}>
          {/* Timeline Item 1 */}
          <div style={{
            display: "flex",
            width: "100%",
            marginBottom: "50px",
            alignItems: "center"
          }}>
            <div style={{
              flex: "1",
              textAlign: "right",
              padding: "0 40px 0 0"
            }}>
              <h3 style={{
                fontSize: "1.5rem",
                color: "#1976d2",
                marginBottom: "15px",
                fontFamily: "'Montserrat', sans-serif"
              }}>The Beginning</h3>
              <p style={{
                color: "#455a64",
                lineHeight: "1.6"
              }}>
                Sonvitri Foundation was started by two friends who wanted to make a real difference in their city. 
                They began with a simple vision: no one should go hungry in their community.
              </p>
            </div>
            <div style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              backgroundColor: "#ff9800",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontWeight: "bold",
              flexShrink: 0,
              position: "relative",
              zIndex: 2
            }}>
              1
            </div>
            <div style={{ flex: "1" }}></div>
          </div>

          {/* Timeline Connector */}
          <div style={{
            width: "4px",
            height: "60px",
            backgroundColor: "#e0e0e0",
            margin: "-30px 0",
            position: "relative",
            zIndex: 1
          }}></div>

          {/* Timeline Item 2 */}
          <div style={{
            display: "flex",
            width: "100%",
            marginBottom: "50px",
            alignItems: "center"
          }}>
            <div style={{ flex: "1" }}></div>
            <div style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              backgroundColor: "#1976d2",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontWeight: "bold",
              flexShrink: 0,
              position: "relative",
              zIndex: 2
            }}>
              2
            </div>
            <div style={{
              flex: "1",
              textAlign: "left",
              padding: "0 0 0 40px"
            }}>
              <h3 style={{
                fontSize: "1.5rem",
                color: "#1976d2",
                marginBottom: "15px",
                fontFamily: "'Montserrat', sans-serif"
              }}>First Steps</h3>
              <p style={{
                color: "#455a64",
                lineHeight: "1.6"
              }}>
                From humble beginnings with small food drives in local neighborhoods, 
                we quickly saw the tremendous need and the power of community coming together.
              </p>
            </div>
          </div>

          {/* Timeline Connector */}
          <div style={{
            width: "4px",
            height: "60px",
            backgroundColor: "#e0e0e0",
            margin: "-30px 0",
            position: "relative",
            zIndex: 1
          }}></div>

          {/* Timeline Item 3 */}
          <div style={{
            display: "flex",
            width: "100%",
            marginBottom: "50px",
            alignItems: "center"
          }}>
            <div style={{
              flex: "1",
              textAlign: "right",
              padding: "0 40px 0 0"
            }}>
              <h3 style={{
                fontSize: "1.5rem",
                color: "#1976d2",
                marginBottom: "15px",
                fontFamily: "'Montserrat', sans-serif"
              }}>Growth & Impact</h3>
              <p style={{
                color: "#455a64",
                lineHeight: "1.6"
              }}>
                Through dedication and community support, we've grown into a recognized organization 
                helping thousands of people each year with food, resources, and support.
              </p>
            </div>
            <div style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              backgroundColor: "#4caf50",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontWeight: "bold",
              flexShrink: 0,
              position: "relative",
              zIndex: 2
            }}>
              3
            </div>
            <div style={{ flex: "1" }}></div>
          </div>
        </div>

        {/* Founders Section */}
        <div style={{
          backgroundColor: "#f8fbff",
          borderRadius: "12px",
          padding: "40px",
          textAlign: "center",
          maxWidth: "800px",
          marginBottom: "40px",
          boxShadow: "0 5px 15px rgba(0,0,0,0.05)"
        }}>
          <h3 style={{
            fontSize: "1.8rem",
            color: "#1976d2",
            marginBottom: "20px",
            fontFamily: "'Montserrat', sans-serif"
          }}>Our Founders</h3>
          <p style={{
            color: "#455a64",
            lineHeight: "1.7",
            fontStyle: "italic",
            marginBottom: "20px"
          }}>
            "We started with just a car full of groceries and hearts full of hope. 
            Seeing our community come together to support one another has been the greatest reward."
          </p>
          <div style={{
            display: "flex",
            justifyContent: "center",
            gap: "30px",
            flexWrap: "wrap",
            marginTop: "30px"
          }}>
            <div style={{ textAlign: "center" }}>
              <div style={{
                width: "100px",
                height: "100px",
                borderRadius: "50%",
                backgroundColor: "#e0e0e0",
                margin: "0 auto 15px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "40px",
                color: "#999"
              }}>
                👤
              </div>
              <h4 style={{
                color: "#1976d2",
                marginBottom: "5px",
                fontFamily: "'Montserrat', sans-serif"
              }}>Founder Name</h4>
              <p style={{ color: "#455a64", fontSize: "0.9rem" }}>Co-Founder</p>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{
                width: "100px",
                height: "100px",
                borderRadius: "50%",
                backgroundColor: "#e0e0e0",
                margin: "0 auto 15px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "40px",
                color: "#999"
              }}>
                👤
              </div>
              <h4 style={{
                color: "#1976d2",
                marginBottom: "5px",
                fontFamily: "'Montserrat', sans-serif"
              }}>Founder Name</h4>
              <p style={{ color: "#455a64", fontSize: "0.9rem" }}>Co-Founder</p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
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
          e.target.style.backgroundColor = "#1976d2";
          e.target.style.color = "white";
        }} onMouseOut={(e) => {
          e.target.style.backgroundColor = "transparent";
          e.target.style.color = "#1976d2";
        }}>
          Read Our Full Story
        </button>
      </div>
    </section>
  );
}