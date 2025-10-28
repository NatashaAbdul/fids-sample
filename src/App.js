import React from "react";
import FlightBoard from "./FlightBoard";

function App() {
  return (
    <div style={{ fontFamily: "sans-serif", padding: "2rem", backgroundColor: "#111", color: "#fff", minHeight: "100vh" }}>
      <h1 style={{ textAlign: "center", marginBottom: "2rem" }}>Flight Information Display</h1>
      <FlightBoard />
    </div>
  );
}

export default App;
