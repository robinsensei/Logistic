import React from "react";

const Button = ({ children, onClick, type = "button", style = {}, ...props }) => (
  <button
    type={type}
    style={{
      background: "#0070f3",
      color: "#fff",
      padding: "0.75rem 1.5rem",
      border: "none",
      borderRadius: "4px",
      fontSize: "1rem",
      cursor: "pointer",
      ...style,
    }}
    onClick={onClick}
    {...props}
  >
    {children}
  </button>
);

export default Button;