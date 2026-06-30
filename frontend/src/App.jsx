import { useState } from "react";
import Dashboard from "./components/Dashboard";
import AddEmployee from "./components/AddEmployee";
import Reports from "./components/Reports";
import Camera from "./components/Camera";

const tabs = ["Dashboard", "Camera", "Employees", "Reports"];

export default function App() {
  const [activeTab, setActiveTab] = useState("Dashboard");

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "Segoe UI, sans-serif" }}>
      {/* Sidebar */}
      <div style={{
        width: "220px", background: "#0f172a", color: "white",
        display: "flex", flexDirection: "column", padding: "20px 0"
      }}>
        <div style={{ padding: "0 20px 30px", borderBottom: "1px solid #1e293b" }}>
          <h2 style={{ margin: 0, fontSize: "16px", color: "#a78bfa" }}>🎯 Face Attendance</h2>
          <p style={{ margin: "4px 0 0", fontSize: "12px", color: "#64748b" }}>Smart System</p>
        </div>
        {tabs.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{
            background: activeTab === tab ? "#7c3aed" : "transparent",
            color: activeTab === tab ? "white" : "#94a3b8",
            border: "none", padding: "12px 20px", textAlign: "left",
            cursor: "pointer", fontSize: "14px", marginTop: "4px",
            borderLeft: activeTab === tab ? "3px solid #a78bfa" : "3px solid transparent"
          }}>
            {tab === "Dashboard" && "📊 "}{tab === "Camera" && "📷 "}
            {tab === "Employees" && "👥 "}{tab === "Reports" && "📈 "}
            {tab}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, background: "#0f172a", padding: "30px", overflowY: "auto" }}>
        {activeTab === "Dashboard" && <Dashboard />}
        {activeTab === "Camera" && <Camera />}
        {activeTab === "Employees" && <AddEmployee />}
        {activeTab === "Reports" && <Reports />}
      </div>
    </div>
  );
}