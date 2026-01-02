import React from "react";

function BottomActionBar() {
  return (
    <div
      style={{
        position: "fixed",
        bottom: "20px",
        left: "50%",
        transform: "translateX(-50%)",
        width: "92%",
        maxWidth: "420px",
        backgroundColor: "#6C625C",
        borderRadius: "32px",
        padding: "14px 22px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 5px 15px rgba(0, 0, 0, 0.3)",
      }}
    >
      <IconGrid />
      <IconBookmark />
      <IconTimer />
      <IconLayout />
      <IconAdd />
      <IconHelp />
    </div>
  );
}

// --- Clean White SVG Icons (no color fonts, simple filled look) ---

const iconProps = {
  width: 22,
  height: 22,
  fill: "white",
  style: { opacity: 0.95, cursor: "pointer" },
};

const IconGrid = () => (
  <svg {...iconProps} viewBox="0 0 24 24">
    <path d="M4 4h7v7H4V4zm9 0h7v7h-7V4zM4 13h7v7H4v-7zm9 0h7v7h-7v-7z" />
  </svg>
);

const IconBookmark = () => (
  <svg {...iconProps} viewBox="0 0 24 24">
    <path d="M6 2h12a2 2 0 0 1 2 2v18l-8-3-8 3V4a2 2 0 0 1 2-2z" />
  </svg>
);

const IconTimer = () => (
  <svg {...iconProps} viewBox="0 0 24 24">
    <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
  </svg>
);

const IconLayout = () => (
  <svg {...iconProps} viewBox="0 0 24 24">
    <path d="M3 5v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5H3zm4 14H5V9h2v10zm6 0h-4V9h4v10zm6 0h-4V9h4v10zm0-12H5V7h14v0z" />
  </svg>
);

const IconAdd = () => (
  <svg {...iconProps} viewBox="0 0 24 24">
    <path d="M12 5v14m7-7H5" stroke="white" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const IconHelp = () => (
  <svg {...iconProps} viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" fill="white" opacity="0.2" />
    <path
      d="M12 17h.01M12 13a2 2 0 1 0-2-2h1.5a.5.5 0 0 1 .5.5v.5a1 1 0 0 0 1 1z"
      fill="white"
    />
  </svg>
);

export default BottomActionBar;
