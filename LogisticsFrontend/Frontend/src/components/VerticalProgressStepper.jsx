import React from "react";

const VerticalProgressStepper = ({ steps, currentStep, onStepClick }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
    {steps.map((label, idx) => (
      <div key={idx} style={{ display: "flex", alignItems: "flex-start" }}>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginRight: 16 }}>

          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: "50%",
              background: idx === currentStep ? "#1976d2" : "#fff",
              border: `3px solid ${idx <= currentStep ? "#1976d2" : "#bdbdbd"}`,
              transition: "background 0.2s, border 0.2s",
              boxSizing: "border-box",
              marginBottom: 2,
            }}
          />

          {idx < steps.length - 1 && (
            <div
              style={{
                width: 4,
                height: 32,
                background: idx < currentStep ? "#1976d2" : "#bdbdbd",
                marginTop: 2,
                borderRadius: 2,
                transition: "background 0.2s",
              }}
            />
          )}
        </div>

        <div
          onClick={() => onStepClick && onStepClick(idx)}
          style={{
            cursor: "pointer",
            color: idx === currentStep ? "#1976d2" : "#333",
            fontWeight: idx === currentStep ? "bold" : "normal",
            padding: "0.5rem 1rem",
            background: idx === currentStep ? "#e3f2fd" : "transparent",
            borderRadius: "4px",
            minWidth: 0,
            transition: "background 0.2s",
            userSelect: "none",
          }}
        >
          {label}
        </div>
      </div>
    ))}
  </div>
);

export default VerticalProgressStepper;