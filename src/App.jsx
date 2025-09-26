// src/App.jsx
import React from "react";

const URL = "https://documento.uat.errepar.com/doctrina/20220512020242744";

export default function App() {
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        backgroundColor: "green",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        margin: 0,
        padding: 0,
      }}
    >
      <iframe
        src={`/embed?u=${encodeURIComponent(URL)}`}
        title="Documento Errepar (embebido)"
        style={{
          width: "50vw",
          height: "80vh",
          border: "none",
          boxShadow: "0 4px 16px rgba(0,0,0,.3)",
          background: "white",
        }}
      />
    </div>
  );
}
