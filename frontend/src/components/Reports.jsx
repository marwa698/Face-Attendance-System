import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://127.0.0.1:8000";

export default function Reports() {
  const [history, setHistory] = useState([]);
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    axios.get(`${API}/attendance/history`).then(r => setHistory(r.data));
    axios.get(`${API}/reports/summary`).then(r => setSummary(r.data));
  }, []);

  const exportExcel = () => {
    window.open(`${API}/reports/export`, "_blank");
  };

  return (
    <div>
      <h1 style={{ color: "white", marginBottom: "24px" }}>📈 Reports & Analytics</h1>

      {summary && (
        <div style={{ background: "#1e293b", borderRadius: "12px", padding: "20px", marginBottom: "24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <h3 style={{ color: "white", margin: 0 }}>Today's Summary — {summary.date}</h3>
              <p style={{ color: "#64748b", margin: "4px 0 0" }}>
                Attendance Rate: <span style={{ color: "#a78bfa" }}>{summary.attendance_rate}%</span>
              </p>
            </div>
            <button onClick={exportExcel} style={{
              background: "#064e3b", color: "#34d399", border: "1px solid #34d399",
              padding: "10px 20px", borderRadius: "8px", cursor: "pointer", fontSize: "14px"
            }}>
              📥 Export to Excel
            </button>
          </div>
        </div>
      )}

      <div style={{ background: "#1e293b", borderRadius: "12px", padding: "20px" }}>
        <h3 style={{ color: "white", marginBottom: "16px" }}>Attendance History</h3>
        {history.length === 0 ? (
          <p style={{ color: "#64748b" }}>No records yet</p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ color: "#64748b", fontSize: "13px" }}>
                <th style={{ textAlign: "left", padding: "8px" }}>Name</th>
                <th style={{ textAlign: "left", padding: "8px" }}>Date</th>
                <th style={{ textAlign: "left", padding: "8px" }}>Check In</th>
                <th style={{ textAlign: "left", padding: "8px" }}>Status</th>
                <th style={{ textAlign: "left", padding: "8px" }}>Confidence</th>
              </tr>
            </thead>
            <tbody>
              {history.map(r => (
                <tr key={r.id} style={{ borderTop: "1px solid #0f172a" }}>
                  <td style={{ padding: "12px 8px", color: "white" }}>{r.employee_name}</td>
                  <td style={{ padding: "12px 8px", color: "#94a3b8" }}>{r.date}</td>
                  <td style={{ padding: "12px 8px", color: "#94a3b8" }}>{r.check_in_time}</td>
                  <td style={{ padding: "12px 8px" }}>
                    <span style={{
                      background: "#064e3b", color: "#34d399",
                      padding: "2px 10px", borderRadius: "20px", fontSize: "12px"
                    }}>✅ {r.status}</span>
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