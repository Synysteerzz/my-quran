import React from "react";

const Content = ({ children }) => {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(160deg, #f7f5ee 0%, #f0ede0 50%, #ece8d8 100%)",
        padding: "32px 36px",
        fontFamily: "'Georgia', 'Times New Roman', serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative background pattern */}
      <div
        style={{
          position: "fixed",
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: `
            radial-gradient(circle at 10% 20%, rgba(13,61,38,0.04) 0%, transparent 40%),
            radial-gradient(circle at 90% 80%, rgba(212,175,55,0.06) 0%, transparent 40%)
          `,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <div style={{ position: "relative", zIndex: 1 }}>
        {children}
      </div>
    </div>
  );
};

export default Content;
