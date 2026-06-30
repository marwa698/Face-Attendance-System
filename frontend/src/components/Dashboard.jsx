import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://127.0.0.1:8000";

const Card = ({ title, value, color, icon }) => (
  <div style={{
    background: "#1e293b", borderRadius: "12px", padding: "24px",
    flex: 1, borderTop: `3px solid ${color}`
  }}>
    <div style={{ fontSize: "28px", marginBottom: "8px" }}>{icon}</div>
    <div style={{ fontSize: "32px", fontWeight: "bold", color }}>{value}</div>
    <div style={{ color: "#64748b", fontSize: "14px", marginTop: "4px" }}>{title}</div>
  </div>
);

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    axios.get(`${API}/reports/summary`).then(r => setSummary(r.data));
    axios.get(`${API}/attendance/today`).then(r => setAttendance(r.data));
  }, []);

  return (
    <div>
      <h1 style={{ color: "white", marginBottom: "8px" }}>📊 Dashboard</h1>
      <p style={{ color: "#64748b", marginBottom: "24px" }}>
        {new Date().toLocaleDateString("ar-EG", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
      </p>

      {summary && (
        <div style={{ display: "flex", gap: "16px", marginBottom: "30px" }}>
          <Card title="Total Employees" value={summary.total_employees} color="#a78bfa" icon="👥" />
          <Card title="Present Today" value={summary.present} color="#34d399" icon="✅" />
          <Card title="Absent" value={summary.absent} color="#f87171" icon="❌" />
          <Card title="Attendance Rate" value={`${summary.attendance_rate}%`} color="#60a5fa" icon="📈" />
        </div>
      )}

      <div style={{ background: "#1e293b", borderRadius: "12px", padding: "20px" }}>
        <h3 style={{ color: "white", marginBottom: "16px" }}>Today's Attendance</h3>
        {attendance.length === 0 ? (
          <p style={{ color: "#64748b" }}>No records yet today</p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ color: "#64748b", fontSize: "13px" }}>
                <th style={{ textAlign: "left", padding: "8px" }}>Name</th>
                <th style={{ textAlign: "left", padding: "8px" }}>Check In</th>
                <th style={{ textAlign: "left", padding: "8px" }}>Status</th>
                <th style={{ textAlign: "left", padding: "8px" }}>Confidence</th>
              </tr>
            </thead>
            <tbody>
              {attendance.map(r => (
                <tr key={r.id} style={{ borderTop: "1px solid #0f172a" }}>
                  <td style={{ padding: "12px 8px", color: "white" }}>{r.employee_name}</td>
                  <td style={{ padding: "12px 8px", color: "#94a3b8" }}>{r.check_in_time}</td>
                  <td style={{ padding: "12px 8px" }}>
                    <span style={{ background: "#064e3b", color: "#34d399", padding: "2px 10px", borderRadius: "20px", fontSize: "12px" }}>
                      ✅ {r.status}
                    </span>
                  </td>
                  <td style={{ padding: "12px 8px", color: "#a78bfa" }}>{r.confidence}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}