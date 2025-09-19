import React, { useState, useEffect } from "react";

// Sample images with different aspect ratios
const defaultImages = [
  { src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", aspect: "landscape" },
  { src: "https://images.unsplash.com/photo-1559028012-481c04fa702d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", aspect: "portrait" },
  { src: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", aspect: "landscape" },
  { src: "https://images.unsplash.com/photo-1504672281656-e4981d70414b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", aspect: "portrait" },
  { src: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", aspect: "landscape" },
  { src: "https://images.unsplash.com/photo-1527525443983-6e60c75fff46?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", aspect: "portrait" },
  { src: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", aspect: "landscape" },
  { src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", aspect: "portrait" },
  { src: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", aspect: "landscape" },
  { src: "https://images.unsplash.com/photo-1576671414121-aa0e18870b89?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", aspect: "portrait" },
  { src: "https://images.unsplash.com/photo-1593113630400-ea4288922497?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", aspect: "landscape" },
  { src: "https://images.unsplash.com/photo-1516585427167-9f4af9627e6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", aspect: "portrait" }
];

export default function MasonryGallery({ images = defaultImages }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [loadedImages, setLoadedImages] = useState({});
  const [columns, setColumns] = useState(3);

  // Adjust columns based on screen size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setColumns(1);
      } else if (window.innerWidth < 1024) {
        setColumns(2);
      } else {
        setColumns(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleImageClick = (image) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const handleImageLoad = (src) => {
    setLoadedImages(prev => ({ ...prev, [src]: true }));
  };

  // Organize images into columns for masonry layout
  const organizeImages = () => {
    const columnsArray = Array.from({ length: columns }, () => []);
    
    images.forEach((image, index) => {
      const columnIndex = index % columns;
      columnsArray[columnIndex].push(image);
    });
    
    return columnsArray;
  };

  return (
    <section style={{ 
      padding: "40px 20px 80px", 
      backgroundColor: "#f8fbff",
      backgroundImage: "linear-gradient(to bottom, #f8fbff 0%, #e8f2ff 100%)",
      position: "relative",
      minHeight: "100vh"
    }}>
      {/* Decorative elements */}
      <div style={{
        position: "absolute",
        top: "50px",
        right: "-40px",
        width: "120px",
        height: "120px",
        borderRadius: "50%",
        backgroundColor: "rgba(25, 118, 210, 0.1)",
        zIndex: 0
      }}></div>
      <div style={{
        position: "absolute",
        bottom: "80px",
        left: "-30px",
        width: "100px",
        height: "100px",
        borderRadius: "50%",
        backgroundColor: "rgba(255, 152, 0, 0.1)",
        zIndex: 0
      }}></div>
      
      <div style={{
        maxWidth: "1400px",
        margin: "0 auto",
        position: "relative",
        zIndex: 1
      }}>
        {/* Gallery Header */}
        <div style={{ textAlign: "center", marginBottom: "50px" }}>
          <h2 style={{
            fontSize: "2.5rem",
            fontWeight: "700",
            color: "#1976d2",
            marginBottom: "15px",
            fontFamily: "'Montserrat', sans-serif"
          }}>
            Community Gallery
          </h2>
          <p style={{
            fontSize: "1.1rem",
            color: "#455a64",
            maxWidth: "600px",
            margin: "0 auto"
          }}>
            Moments of hope, joy, and impact from our events and initiatives
          </p>
        </div>

        {/* Masonry Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: `repeat(${columns}, 1fr)`,
          gap: "20px",
          alignItems: "start"
        }}>
          {organizeImages().map((column, columnIndex) => (
            <div key={columnIndex} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {column.map((image, index) => (
                <div 
                  key={`${columnIndex}-${index}`}
                  style={{ 
                    overflow: "hidden", 
                    borderRadius: "16px",
                    boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
                    cursor: "pointer",
                    transition: "all 0.4s ease",
                    position: "relative",
                    backgroundColor: "#f5f5f5"
                  }}
                  onClick={() => handleImageClick(image)}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = "translateY(-8px)";
                    e.currentTarget.style.boxShadow = "0 15px 30px rgba(0,0,0,0.15)";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.12)";
                  }}
                >
                  {/* Loading placeholder */}
                  {!loadedImages[image.src] && (
                    <div style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      backgroundColor: "#e3f2fd",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: "16px",
                      zIndex: 2
                    }}>
                      <div style={{
                        width: "40px",
                        height: "40px",
                        border: "3px solid #f3f3f3",
                        borderTop: "3px solid #1976d2",
                        borderRadius: "50%",
                        animation: "spin 1s linear infinite"
                      }}></div>
                    </div>
                  )}
                  
                  {/* Actual image */}
                  <img 
                    src={image.src} 
                    alt={`Gallery image ${columnIndex}-${index}`} 
                    style={{ 
                      width: "100%", 
                      height: "auto",
                      display: loadedImages[image.src] ? "block" : "none",
                      transition: "transform 0.5s ease"
                    }}
                    onLoad={() => handleImageLoad(image.src)}
                  />
                  
                  {/* Hover overlay */}
                  <div style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%)",
                    opacity: 0,
                    transition: "opacity 0.3s ease",
                    display: "flex",
                    alignItems: "flex-end",
                    padding: "20px",
                    color: "white",
                    zIndex: 1
                  }} className="hover-overlay">
                    <div style={{ transform: "translateY(20px)", transition: "transform 0.3s ease" }} className="overlay-content">
                      <h3 style={{ margin: "0 0 8px 0", fontSize: "1.1rem" }}>Community Event</h3>
                      <p style={{ margin: 0, fontSize: "0.9rem", opacity: 0.9 }}>Click to view larger</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Empty state if no images */}
        {images.length === 0 && (
          <div style={{
            textAlign: "center",
            padding: "60px 20px",
            color: "#455a64"
          }}>
            <div style={{
              fontSize: "4rem",
              marginBottom: "20px",
              opacity: 0.5
            }}>
              📸
            </div>
            <h3 style={{
              color: "#1976d2",
              marginBottom: "10px"
            }}>
              No images to display
            </h3>
            <p>Add image URLs to see your gallery here.</p>
          </div>
        )}
      </div>

      {/* Modal for enlarged image */}
      {selectedImage && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0, 0, 0, 0.95)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000,
          padding: "20px",
          opacity: 0,
          animation: "fadeIn 0.3s forwards"
        }} onClick={closeModal}>
          <div style={{
            maxWidth: "90%",
            maxHeight: "90%",
            position: "relative",
            transform: "scale(0.9)",
            animation: "zoomIn 0.3s forwards"
          }} onClick={(e) => e.stopPropagation()}>
            <img 
              src={selectedImage.src} 
              alt="Enlarged gallery view" 
              style={{
                maxWidth: "100%",
                maxHeight: "80vh",
                objectFit: "contain",
                borderRadius: "12px",
                boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
              }}
            />
            <button style={{
              position: "absolute",
              top: "-45px",
              right: "0",
              backgroundColor: "rgba(255, 255, 255, 0.15)",
              color: "white",
              border: "none",
              borderRadius: "50%",
              width: "40px",
              height: "40px",
              fontSize: "1.5rem",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.2s ease",
              backdropFilter: "blur(5px)"
            }} 
            onClick={closeModal}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = "rgba(255, 255, 255, 0.25)";
              e.target.style.transform = "rotate(90deg)";
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = "rgba(255, 255, 255, 0.15)";
              e.target.style.transform = "rotate(0deg)";
            }}>
              ×
            </button>
          </div>
        </div>
      )}

      {/* CSS for animations */}
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          @keyframes fadeIn {
            to { opacity: 1; }
          }
          @keyframes zoomIn {
            to { transform: scale(1); }
          }
          .hover-overlay {
            opacity: 0;
          }
          div:hover .hover-overlay {
            opacity: 1;
          }
          div:hover .overlay-content {
            transform: translateY(0);
          }
        `}
      </style>
    </section>
  );
}