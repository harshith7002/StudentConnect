import { useEffect, useState } from "react";

export default function BackendStatus() {
  const [status, setStatus] = useState("⏳ Checking backend...");

  useEffect(() => {
    fetch("http://localhost:8084/api/test/ping")
      .then(res => res.text())
      .then(data => setStatus(`✅ Connected: ${data}`))
      .catch(err => {
        console.error(err);
        setStatus("❌ Could not connect to backend");
      });
  }, []);

  return (
    <div style={{
      fontFamily: "Arial, sans-serif",
      padding: "20px",
      backgroundColor: "#eef5ff",
      borderRadius: "10px",
      maxWidth: "450px",
      margin: "20px auto",
      textAlign: "center",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
    }}>
      <h2>Backend Connection Status</h2>
      <p>{status}</p>
    </div>
  );
}
