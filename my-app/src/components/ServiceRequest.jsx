import React, { useState } from "react";

const ServiceRequest = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [fromTime, setFromTime] = useState("");
  const [toDate, setToDate] = useState("");
  const [toTime, setToTime] = useState("");

  const handleConfirm = () => {
    alert(
      `Title: ${title}\nDescription: ${description}\nFrom: ${fromDate} ${fromTime}\nTo: ${toDate} ${toTime}`
    );
  };

  return (
    <div
      style={{
        background: "#f3f3f3",
        borderRadius: "20px",
        padding: "20px",
        width: "360px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        fontFamily: "Inter, sans-serif",
        color: "#333",
      }}
    >
      {/* User Info */}
      <div style={{ display: "flex", alignItems: "center", marginBottom: "15px" }}>
        <img
          src="https://via.placeholder.com/50"
          alt="User avatar"
          style={{ width: "50px", height: "50px", borderRadius: "50%", marginRight: "10px" }}
        />
        <div>
          <h4 style={{ margin: 0 }}>Name Here</h4>
          <span style={{ fontSize: "0.9rem", color: "#555" }}>@username 👋</span>
        </div>
      </div>

      {/* Title Input */}
      <div style={{ marginBottom: "10px" }}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            outline: "none",
            fontSize: "1rem",
          }}
        />
      </div>

      {/* Description Input */}
      <div style={{ marginBottom: "10px" }}>
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            outline: "none",
            resize: "none",
            fontSize: "1rem",
          }}
        />
      </div>

      {/* Upload Box */}
      <div
        style={{
          background: "#fff",
          border: "1px dashed #bbb",
          borderRadius: "10px",
          padding: "10px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "15px",
        }}
      >
        <span style={{ color: "#666" }}>Images & Videos</span>
        <span style={{ fontSize: "20px" }}>📎</span>
      </div>

      {/* Availability Section */}
      <div style={{ marginBottom: "15px" }}>
        <h4 style={{ marginBottom: "8px" }}>Availability 🗓️</h4>

        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
          <div>
            <label style={{ display: "block", fontSize: "0.85rem", color: "#555" }}>From Date</label>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              style={{
                padding: "5px",
                borderRadius: "6px",
                border: "1px solid #ccc",
              }}
            />
          </div>
          <div>
            <label style={{ display: "block", fontSize: "0.85rem", color: "#555" }}>Time</label>
            <input
              type="time"
              value={fromTime}
              onChange={(e) => setFromTime(e.target.value)}
              style={{
                padding: "5px",
                borderRadius: "6px",
                border: "1px solid #ccc",
              }}
            />
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div>
            <label style={{ display: "block", fontSize: "0.85rem", color: "#555" }}>To Date</label>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              style={{
                padding: "5px",
                borderRadius: "6px",
                border: "1px solid #ccc",
              }}
            />
          </div>
          <div>
            <label style={{ display: "block", fontSize: "0.85rem", color: "#555" }}>Time</label>
            <input
              type="time"
              value={toTime}
              onChange={(e) => setToTime(e.target.value)}
              style={{
                padding: "5px",
                borderRadius: "6px",
                border: "1px solid #ccc",
              }}
            />
          </div>
        </div>
      </div>

      {/* Confirm Button */}
      <button
        onClick={handleConfirm}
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
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "8px",
        }}
      >
        Confirm ➜
      </button>
    </div>
  );
};

export default ServiceRequest;
