import React from "react";

export default function WorkGallery() {
  // Placeholder data, later we can replace with real events/projects
  const projects = [
    { 
      title: "Food Drive at Vridh Ashram", 
      description: "Distributed nutritious meals to 50+ elderly residents, bringing warmth and nourishment to those in need.",
      category: "Food Distribution",
      impact: "50+ meals served"
    },
    { 
      title: "Winter Blanket Distribution", 
      description: "Provided warm blankets and winter essentials to families struggling during the cold season.",
      category: "Essential Supplies",
      impact: "100+ families helped"
    },
    { 
      title: "Community Health Event", 
      description: "Organized a health awareness camp with local volunteers and medical professionals.",
      category: "Health & Wellness",
      impact: "200+ participants"
    },
    { 
      title: "Educational Support Program", 
      description: "Provided school supplies and educational resources to underprivileged children in the community.",
      category: "Education",
      impact: "75+ children supported"
    },
    { 
      title: "Hygiene Kit Distribution", 
      description: "Distributed hygiene kits containing essential items to promote health and well-being.",
      category: "Health & Wellness",
      impact: "150+ kits distributed"
    },
    { 
      title: "Festival Celebration", 
      description: "Organized a special event with food, gifts, and activities for community members during festival season.",
      category: "Community Event",
      impact: "120+ attendees"
    }
  ];

  // Get unique categories for filtering
  const categories = [...new Set(projects.map(project => project.category))];

  return (
    <section style={{ 
      padding: "80px 20px", 
      backgroundColor: "white",
      position: "relative"
    }}>
      {/* Decorative elements */}
      <div style={{
        position: "absolute",
        top: "50px",
        right: "-40px",
        width: "120px",
        height: "120px",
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
            Our Projects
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
            maxWidth: "700px",
            margin: "0 auto"
          }}>
            Explore the various initiatives and programs we've organized to make a positive impact in our community.
          </p>
        </div>

        {/* Category Filters (optional for future functionality) */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "10px",
          marginBottom: "40px"
        }}>
          <button style={{
            padding: "8px 20px",
            backgroundColor: "#1976d2",
            color: "white",
            border: "none",
            borderRadius: "20px",
            fontSize: "0.9rem",
            fontWeight: "600",
            cursor: "pointer"
          }}>
            All Projects
          </button>
          {categories.map((category, index) => (
            <button key={index} style={{
              padding: "8px 20px",
              backgroundColor: "transparent",
              color: "#1976d2",
              border: "1px solid #1976d2",
              borderRadius: "20px",
              fontSize: "0.9rem",
              fontWeight: "500",
              cursor: "pointer",
              transition: "all 0.3s ease"
            }} onMouseOver={(e) => {
              e.target.style.backgroundColor = "#1976d2";
              e.target.style.color = "white";
            }} onMouseOut={(e) => {
              e.target.style.backgroundColor = "transparent";
              e.target.style.color = "#1976d2";
            }}>
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
          gap: "30px"
        }}>
          {projects.map((project, index) => (
            <div key={index} style={{ 
              backgroundColor: "#f8fbff",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              cursor: "pointer"
            }} onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.12)";
            }} onMouseOut={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 5px 15px rgba(0,0,0,0.08)";
            }}>
              {/* Project Image Placeholder */}
              <div style={{
                height: "200px",
                backgroundColor: index % 3 === 0 ? "#e3f2fd" : 
                                index % 3 === 1 ? "#fff3e0" : "#e8f5e9",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "50px",
                color: index % 3 === 0 ? "#1976d2" : 
                       index % 3 === 1 ? "#ff9800" : "#4caf50"
              }}>
                {index % 3 === 0 ? "🍎" : index % 3 === 1 ? "🛌" : "👨‍👩‍👧‍👦"}
              </div>
              
              <div style={{ padding: "25px" }}>
                <div style={{
                  display: "inline-block",
                  backgroundColor: index % 3 === 0 ? "rgba(25, 118, 210, 0.1)" : 
                                  index % 3 === 1 ? "rgba(255, 152, 0, 0.1)" : "rgba(76, 175, 80, 0.1)",
                  color: index % 3 === 0 ? "#1976d2" : 
                         index % 3 === 1 ? "#ff9800" : "#4caf50",
                  padding: "5px 12px",
                  borderRadius: "15px",
                  fontSize: "0.8rem",
                  fontWeight: "600",
                  marginBottom: "15px"
                }}>
                  {project.category}
                </div>
                
                <h3 style={{
                  fontSize: "1.4rem",
                  color: "#1976d2",
                  marginBottom: "12px",
                  fontFamily: "'Montserrat', sans-serif"
                }}>
                  {project.title}
                </h3>
                
                <p style={{
                  color: "#455a64",
                  lineHeight: "1.6",
                  marginBottom: "20px"
                }}>
                  {project.description}
                </p>
                
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  backgroundColor: "rgba(25, 118, 210, 0.05)",
                  padding: "10px 15px",
                  borderRadius: "8px",
                  marginTop: "15px"
                }}>
                  <span style={{ 
                    fontWeight: "600", 
                    color: "#1976d2",
                    marginRight: "8px"
                  }}>Impact:</span>
                  <span style={{ color: "#455a64" }}>{project.impact}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div style={{ textAlign: "center", marginTop: "50px" }}>
          <p style={{
            color: "#455a64",
            marginBottom: "20px",
            fontSize: "1.1rem"
          }}>
            Want to support our ongoing projects and initiatives?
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
            Support Our Work
          </button>
        </div>
      </div>
    </section>
  );
}