import { useRef, useState, useCallback } from "react";
import Webcam from "react-webcam";
import axios from "axios";

const API = "http://127.0.0.1:8000";

export default function Camera() {
  const webcamRef = useRef(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isScanning, setIsScanning] = useState(false);

  const capture = useCallback(async () => {
    if (!webcamRef.current) return;
    setLoading(true);

    const imageSrc = webcamRef.current.getScreenshot();
    const blob = await fetch(imageSrc).then(r => r.blob());
    const formData = new FormData();
    formData.append("photo", blob, "capture.jpg");

    try {
      const res = await axios.post(`${API}/attendance/recognize`, formData);
      setResults(res.data.results || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [webcamRef]);

  const startAutoScan = () => {
    setIsScanning(true);
    const interval = setInterval(() => {
      capture();
    }, 3000);
    setTimeout(() => {
      clearInterval(interval);
      setIsScanning(false);
    }, 30000);
  };

  return (
    <div>
      <h1 style={{ color: "white", marginBottom: "8px" }}>📷 Live Camera</h1>
      <p style={{ color: "#64748b", marginBottom: "24px" }}>
        التعرف على الوجه وتسجيل الحضور تلقائياً
      </p>

      <div style={{ display: "flex", gap: "24px" }}>
        {/* Camera */}
        <div style={{ flex: 1 }}>
          <div style={{ borderRadius: "12px", overflow: "hidden", border: "2px solid #7c3aed" }}>
            <Webcam
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              style={{ width: "100%", display: "block" }}
            />
          </div>
          <div style={{ display: "flex", gap: "12px", marginTop: "16px" }}>
            <button onClick={capture} disabled={loading} style={{
              flex: 1, background: "#7c3aed", color: "white", border: "none",
              padding: "12px", borderRadius: "8px", cursor: "pointer", fontSize: "15px"
            }}>
              {loading ? "⏳ جاري التعرف..." : "📸 Capture & Recognize"}
            </button>
            <button onClick={startAutoScan} disabled={isScanning} style={{
              flex: 1, background: isScanning ? "#1e293b" : "#064e3b",
              color: isScanning ? "#64748b" : "#34d399",
              border: "1px solid currentColor", padding: "12px",
              borderRadius: "8px", cursor: "pointer", fontSize: "15px"
            }}>
              {isScanning ? "🔄 Scanning..." : "▶ Auto Scan (30s)"}
            </button>
          </div>
        </div>

        {/* Results */}
        <div style={{ width: "280px", background: "#1e293b", borderRadius: "12px", padding: "20px" }}>
          <h3 style={{ color: "white", marginBottom: "16px" }}>Recognition Results</h3>
          {results.length === 0 ? (
            <p style={{ color: "#64748b", fontSize: "14px" }}>No results yet — capture a photo</p>
          ) : (
            results.map((r, i) => (
              <div key={i} style={{
                background: "#0f172a", borderRadius: "8px", padding: "14px",
                marginBottom: "10px", borderLeft: `3px solid ${r.status === "recorded" ? "#34d399" : "#f59e0b"}`
              }}>
                <div style={{ color: "white", fontWeight: "bold" }}>👤 {r.name}</div>
                <div style={{ color: "#64748b", fontSize: "12px", marginTop: "4px" }}>
                  🕐 {r.time}
                </div>
                <div style={{ marginTop: "6px" }}>
                  {r.status === "recorded" ? (
                    <span style={{ color: "#34d399", fontSize: "12px" }}>✅ Recorded</span>
                  ) : (
                    <span style={{ color: "#f59e0b", fontSize: "12px" }}>⚠️ Already recorded today</span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}