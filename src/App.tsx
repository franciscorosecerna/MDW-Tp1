import React from "react";
import Alumno from "./Alumno";

const App = () => {
  const alumnos = ["Alumno1", "Alumno2", "Alumno3", "Alumno5"];

  return (
    <div style={{ 
      padding: "40px", 
      backgroundColor: "#f9fafb",
      minHeight: "100vh"
    }}>
      <h1 style={{ 
        textAlign: "center", 
        marginBottom: "30px",
        color: "#1f2937"
      }}>
        Lista de Asistencia
      </h1>
      <div style={{ 
        display: "flex", 
        flexWrap: "wrap", 
        gap: "20px",
        justifyContent: "center",
        maxWidth: "1200px",
        margin: "0 auto"
      }}>
        {alumnos.map((nombre, i) => (
          <Alumno 
            key={i} 
            nombre={nombre}
            onToggle={(presente) => console.log(`${nombre}: ${presente ? "Presente" : "Ausente"}`)}
          />
        ))}
      </div>
    </div>
  );
};

export default App;