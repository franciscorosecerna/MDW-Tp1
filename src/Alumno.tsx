import React, { useState } from "react";

const Alumno: React.FC<{ nombre?: string; onToggle?: (presente: boolean) => void }> = ({ 
  nombre = "Alumno",
  onToggle 
}) => {
  const [presente, setPresente] = useState(false);
  const [hovered, setHovered] = useState(false);

  const handleClick = () => {
    const nuevoEstado = !presente;
    setPresente(nuevoEstado);
    onToggle?.(nuevoEstado);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={presente}
      aria-label={`${nombre}: ${presente ? "Presente" : "Ausente"}. Clic para cambiar`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        border: `3px solid ${presente ? "#22c55e" : "#ef4444"}`,
        borderRadius: "12px",
        padding: "20px",
        width: "100%",
        maxWidth: "250px",
        minWidth: "180px",
        textAlign: "center",
        cursor: "pointer",
        userSelect: "none",
        backgroundColor: presente ? "#f0fdf4" : "white",
        boxShadow: hovered
          ? "0 8px 20px rgba(0, 0, 0, 0.15)"
          : "0 4px 10px rgba(0, 0, 0, 0.1)",
        transform: hovered ? "translateY(-5px)" : "translateY(0)",
        transition: "all 0.25s ease-in-out",
        outline: "none",
      }}
    >
      <h3 
        style={{ 
          marginBottom: "8px", 
          fontSize: "1.2rem",
          color: "#1f2937"
        }}
      >
        {nombre}
      </h3>
      <p
        style={{
          color: presente ? "#22c55e" : "#ef4444",
          fontWeight: "bold",
          transition: "color 0.3s ease",
          fontSize: "1.1rem",
          margin: 0,
        }}
      >
        {presente ? "✓ Presente" : "✗ Ausente"}
      </p>
    </div>
  );
};

export default Alumno;