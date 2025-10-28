import React, { useEffect, useState } from "react";

const FlightBoard = () => {
  const [flights, setFlights] = useState([]);

  useEffect(() => {
    fetch("/flights.json")
      .then((res) => res.json())
      .then((data) => setFlights(data))
      .catch((err) => console.error("Failed to load flights:", err));
  }, []);

  return (
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr style={{ borderBottom: "2px solid #fff" }}>
          <th style={{ padding: "1rem" }}>Flight</th>
          <th style={{ padding: "1rem" }}>Destination</th>
          <th style={{ padding: "1rem" }}>Time</th>
          <th style={{ padding: "1rem" }}>Status</th>
        </tr>
      </thead>
      <tbody>
        {flights.map((f, i) => (
          <tr key={i} style={{ borderBottom: "1px solid #555", color: f.status === "Delayed" ? "red" : "white" }}>
            <td style={{ padding: "0.5rem 1rem" }}>{f.flight}</td>
            <td style={{ padding: "0.5rem 1rem" }}>{f.destination}</td>
            <td style={{ padding: "0.5rem 1rem" }}>{f.time}</td>
            <td style={{ padding: "0.5rem 1rem", fontWeight: "bold" }}>{f.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default FlightBoard;
