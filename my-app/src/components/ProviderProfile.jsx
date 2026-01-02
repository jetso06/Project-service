import React from "react";

const ProfilePage = () => {
  const services = [
    "Plumbing",
    "Access Mobile, Desktop & TV",
    "Water tank fit",
    "Audio install",
    "Lockset change",
    "Pump clean",
    "Wiring",
  ];

  const reviews = [
    {
      name: "William S. Cunningham",
      rating: 4.5,
      text: "The course is very good, clear and correct but brief. Still, it provides good practice.",
      time: "2 weeks ago",
    },
    {
      name: "Martha E. Thompson",
      rating: 4.5,
      text: "Very detailed and clear, helped me understand difficult parts easily.",
      time: "2 weeks ago",
    },
  ];

  const images = new Array(6).fill("https://via.placeholder.com/60");
  const videos = new Array(6).fill("🎥");

  return (
    <div
      style={{
        fontFamily: "Inter, sans-serif",
        background: "#f3f3f3",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "360px",
          background: "#fff",
          borderRadius: "20px",
          overflow: "hidden",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        }}
      >
        {/* Header */}
        <div
          style={{
            background: "#111827",
            color: "white",
            padding: "15px 20px",
            display: "flex",
            alignItems: "center",
            fontWeight: "600",
            fontSize: "1.1rem",
          }}
        >
          ← PROFILE
        </div>

        {/* Cover area */}
        <div
          style={{
            background: "#aaa",
            height: "120px",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              bottom: "-25px",
              right: "20px",
              background: "#111827",
              color: "white",
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "18px",
            }}
          >
            ✎
          </div>
        </div>

        {/* Profile Card */}
        <div style={{ padding: "40px 20px 10px 20px" }}>
          <div
            style={{
              background: "#fff",
              borderRadius: "12px",
              padding: "15px",
              boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
            }}
          >
            <div style={{ fontSize: "0.9rem", color: "#f97316" }}>3 km away</div>
            <div
              style={{
                fontWeight: "700",
                fontSize: "1.1rem",
                marginTop: "5px",
              }}
            >
              William S. Cunningham
            </div>
            <div style={{ fontSize: "0.9rem", color: "#666" }}>Plumber</div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                fontSize: "0.85rem",
                marginTop: "6px",
              }}
            >
              ⭐ 4.1 | 13 Reviews &nbsp;•&nbsp; 💼 3 Services Rated
            </div>
          </div>
        </div>

        {/* About Section */}
        <div style={{ padding: "10px 20px" }}>
          <h4>About</h4>
          <p style={{ fontSize: "0.9rem", color: "#555" }}>
            Graphic Design is a popular profession requiring creativity and technical skills.
            <span style={{ color: "#2563eb", cursor: "pointer" }}> Read More</span>
          </p>
        </div>

        {/* Services */}
        <div style={{ padding: "10px 20px" }}>
          <h4>Services</h4>
          <div
            style={{
              background: "#fff",
              borderRadius: "12px",
              padding: "10px",
              boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
            }}
          >
            {services.map((s, i) => (
              <div key={i} style={{ padding: "6px 0", borderBottom: i < services.length - 1 ? "1px solid #eee" : "none" }}>
                ⚙️ {s}
              </div>
            ))}
          </div>
        </div>

        {/* Reviews */}
        <div style={{ padding: "10px 20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <h4>Reviews</h4>
            <span style={{ color: "#2563eb", fontSize: "0.9rem" }}>See all</span>
          </div>

          {reviews.map((r, i) => (
            <div
              key={i}
              style={{
                background: "#fff",
                borderRadius: "12px",
                padding: "10px",
                marginTop: "10px",
                boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <img
                  src="https://via.placeholder.com/35"
                  alt="user"
                  style={{ borderRadius: "50%" }}
                />
                <div>
                  <strong>{r.name}</strong>
                  <div style={{ color: "#f59e0b", fontSize: "0.9rem" }}>⭐ {r.rating}</div>
                </div>
              </div>
              <p style={{ fontSize: "0.85rem", color: "#555", marginTop: "6px" }}>{r.text}</p>
              <div style={{ fontSize: "0.8rem", color: "#999" }}>{r.time}</div>
            </div>
          ))}
        </div>

        {/* Images */}
        <div style={{ padding: "10px 20px" }}>
          <h4>Images</h4>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "8px",
              marginBottom: "10px",
            }}
          >
            {images.map((src, i) => (
              <img
                key={i}
                src={src}
                alt="img"
                style={{ borderRadius: "8px", width: "100%", height: "60px", objectFit: "cover" }}
              />
            ))}
          </div>
        </div>

        {/* Videos */}
        <div style={{ padding: "10px 20px" }}>
          <h4>Images</h4>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "8px",
              marginBottom: "10px",
            }}
          >
            {videos.map((v, i) => (
              <div
                key={i}
                style={{
                  background: "#fff",
                  borderRadius: "8px",
                  width: "100%",
                  height: "60px",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                }}
              >
                {v}
              </div>
            ))}
          </div>
        </div>

        {/* Book Service Button */}
        <div style={{ padding: "15px 20px" }}>
          <button
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "25px",
              background: "#111827",
              color: "#fff",
              border: "none",
              fontWeight: "600",
              fontSize: "1rem",
              cursor: "pointer",
            }}
          >
            Book service ➜
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
