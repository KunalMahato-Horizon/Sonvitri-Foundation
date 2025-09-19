import React from "react";

export default function Impact() {
  return (
    <section style={{ 
      padding: "80px 20px", 
      backgroundColor: "white",
      position: "relative"
    }}>
      {/* Decorative elements */}
      <div style={{
        position: "absolute",
        top: "100px",
        right: "-40px",
        width: "120px",
        height: "120px",
        borderRadius: "50%",
        backgroundColor: "rgba(76, 175, 80, 0.1)",
        zIndex: 0
      }}></div>
      <div style={{
        position: "absolute",
        bottom: "80px",
        left: "-30px",
        width: "100px",
        height: "100px",
        borderRadius: "50%",
        backgroundColor: "rgba(25, 118, 210, 0.1)",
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
            Our Impact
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
            Over the years, we've organized food drives, distributed blankets and essentials, 
            and held community events in Vridh Ashram and Manav Seva Ashram. 
            Every small contribution helps change lives.
          </p>
        </div>

        {/* Impact Statistics */}
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "30px",
          marginBottom: "60px"
        }}>
          {/* Meals Provided */}
          <div style={{
            flex: "1",
            minWidth: "200px",
            maxWidth: "250px",
            backgroundColor: "#f8fbff",
            borderRadius: "12px",
            padding: "30px 20px",
            textAlign: "center",
            boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
            transition: "transform 0.3s ease"
          }} onMouseOver={(e) => {
            e.currentTarget.style.transform = "translateY(-5px)";
          }} onMouseOut={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
          }}>
            <div style={{
              fontSize: "2.8rem",
              fontWeight: "700",
              color: "#1976d2",
              marginBottom: "10px"
            }}>5,000+
            </div>
            <div style={{
              color: "#ff9800",
              fontWeight: "600",
              marginBottom: "10px",
              fontSize: "1.1rem"
            }}>Meals Provided</div>
            <p style={{
              color: "#455a64",
              fontSize: "0.9rem",
              lineHeight: "1.5"
            }}>
              Nutritious meals served to those in need through our food drives
            </p>
          </div>

          {/* Families Helped */}
          <div style={{
            flex: "1",
            minWidth: "200px",
            maxWidth: "250px",
            backgroundColor: "#f8fbff",
            borderRadius: "12px",
            padding: "30px 20px",
            textAlign: "center",
            boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
            transition: "transform 0.3s ease"
          }} onMouseOver={(e) => {
            e.currentTarget.style.transform = "translateY(-5px)";
          }} onMouseOut={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
          }}>
            <div style={{
              fontSize: "2.8rem",
              fontWeight: "700",
              color: "#1976d2",
              marginBottom: "10px"
            }}>1,200+
            </div>
            <div style={{
              color: "#ff9800",
              fontWeight: "600",
              marginBottom: "10px",
              fontSize: "1.1rem"
            }}>Families Helped</div>
            <p style={{
              color: "#455a64",
              fontSize: "0.9rem",
              lineHeight: "1.5"
            }}>
              Families supported with essential supplies and resources
            </p>
          </div>

          {/* Events Organized */}
          <div style={{
            flex: "1",
            minWidth: "200px",
            maxWidth: "250px",
            backgroundColor: "#f8fbff",
            borderRadius: "12px",
            padding: "30px 20px",
            textAlign: "center",
            boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
            transition: "transform 0.3s ease"
          }} onMouseOver={(e) => {
            e.currentTarget.style.transform = "translateY(-5px)";
          }} onMouseOut={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
          }}>
            <div style={{
              fontSize: "2.8rem",
              fontWeight: "700",
              color: "#1976d2",
              marginBottom: "10px"
            }}>200+
            </div>
            <div style={{
              color: "#ff9800",
              fontWeight: "600",
              marginBottom: "10px",
              fontSize: "1.1rem"
            }}>Events Organized</div>
            <p style={{
              color: "#455a64",
              fontSize: "0.9rem",
              lineHeight: "1.5"
            }}>
              Community events, food drives, and awareness campaigns
            </p>
          </div>

          {/* Volunteers Engaged */}
          <div style={{
            flex: "1",
            minWidth: "200px",
            maxWidth: "250px",
            backgroundColor: "#f8fbff",
            borderRadius: "12px",
            padding: "30px 20px",
            textAlign: "center",
            boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
            transition: "transform 0.3s ease"
          }} onMouseOver={(e) => {
            e.currentTarget.style.transform = "translateY(-5px)";
          }} onMouseOut={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
          }}>
            <div style={{
              fontSize: "2.8rem",
              fontWeight: "700",
              color: "#1976d2",
              marginBottom: "10px"
            }}>50+
            </div>
            <div style={{
              color: "#ff9800",
              fontWeight: "600",
              marginBottom: "10px",
              fontSize: "1.1rem"
            }}>Active Volunteers</div>
            <p style={{
              color: "#455a64",
              fontSize: "0.9rem",
              lineHeight: "1.5"
            }}>
              Dedicated individuals who make our mission possible
            </p>
          </div>
        </div>

        {/* Community Focus */}
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "40px",
          marginBottom: "60px"
        }}>
          {/* Vridh Ashram */}
          <div style={{
            flex: "1",
            minWidth: "300px",
            maxWidth: "500px",
            backgroundColor: "#fff8e1",
            borderRadius: "12px",
            padding: "30px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.05)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center"
          }}>
            <div style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              backgroundColor: "rgba(255, 152, 0, 0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "20px",
              fontSize: "35px",
              color: "#ff9800"
            }}>
              🏠
            </div>
            <h3 style={{
              fontSize: "1.5rem",
              color: "#1976d2",
              marginBottom: "15px",
              fontFamily: "'Montserrat', sans-serif"
            }}>Vridh Ashram</h3>
            <p style={{
              color: "#455a64",
              lineHeight: "1.6"
            }}>
              We've been regularly supporting the elderly residents of Vridh Ashram with 
              nutritious meals, warm blankets, and essential supplies. Our volunteers 
              also spend time with residents, bringing joy and companionship.
            </p>
          </div>

          {/* Manav Seva Ashram */}
          <div style={{
            flex: "1",
            minWidth: "300px",
            maxWidth: "500px",
            backgroundColor: "#e8f5e9",
            borderRadius: "12px",
            padding: "30px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.05)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center"
          }}>
            <div style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              backgroundColor: "rgba(76, 175, 80, 0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "20px",
              fontSize: "35px",
              color: "#4caf50"
            }}>
              👨‍👩‍👧‍👦
            </div>
            <h3 style={{
              fontSize: "1.5rem",
              color: "#1976d2",
              marginBottom: "15px",
              fontFamily: "'Montserrat', sans-serif"
            }}>Manav Seva Ashram</h3>
            <p style={{
              color: "#455a64",
              lineHeight: "1.6"
            }}>
              Our partnership with Manav Seva Ashram has allowed us to reach families 
              and individuals in need. We organize regular food distribution events and 
              provide essential supplies to support this community.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div style={{ textAlign: "center" }}>
          <h3 style={{
            fontSize: "1.5rem",
            color: "#1976d2",
            marginBottom: "20px",
            fontFamily: "'Montserrat', sans-serif"
          }}>Help Us Increase Our Impact</h3>
          <p style={{
            color: "#455a64",
            lineHeight: "1.6",
            marginBottom: "25px",
            maxWidth: "600px",
            margin: "0 auto 25px"
          }}>
            Your support enables us to reach more people and create lasting change in our community.
          </p>
          <div style={{
            display: "flex",
            justifyContent: "center",
            gap: "15px",
            flexWrap: "wrap"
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
              Make a Donation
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
              See Our Projects
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}