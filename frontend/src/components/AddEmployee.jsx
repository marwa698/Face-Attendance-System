import { useState, useEffect } from "react";
import axios from "axios";

const API = "http://127.0.0.1:8000";

export default function AddEmployee() {
  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [photo, setPhoto] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchEmployees = () => {
    axios.get(`${API}/employees/`).then(r => setEmployees(r.data));
  };

  useEffect(() => { fetchEmployees(); }, []);

  const handleSubmit = async () => {
    if (!name || !photo) {
      setMessage("❌ Name and photo are required");
      return;
    }
    setLoading(true);
    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("department", department);
    formData.append("photo", photo);

    try {
      const res = await axios.post(`${API}/employees/add`, formData);
      setMessage(`✅ ${res.data.message}`);
      setName(""); setEmail(""); setDepartment(""); setPhoto(null);
      fetchEmployees();
    } catch (err) {
      setMessage(`❌ ${err.response?.data?.detail || "Error"}`);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, empName) => {
    if (!window.confirm(`Delete ${empName}?`)) return;
    await axios.delete(`${API}/employees/${id}`);
    fetchEmployees();
  };

  const inputStyle = {
    width: "100%", background: "#0f172a", border: "1px solid #334155",
    borderRadius: "8px", padding: "10px 12px", color: "white",
    fontSize: "14px", boxSizing: "border-box"
  };

  return (
    <div>
      <h1 style={{ color: "white", marginBottom: "24px" }}>👥 Employee Management</h1>
      <div style={{ display: "flex", gap: "24px" }}>

        {/* Add Form */}
        <div style={{ background: "#1e293b", borderRadius: "12px", padding: "24px", width: "320px" }}>
          <h3 style={{ color: "white", marginBottom: "20px" }}>➕ Add Employee</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <input placeholder="Name *" value={name}
              onChange={e => setName(e.target.value)} style={inputStyle} />
            <input placeholder="Email" value={email}
              onChange={e => setEmail(e.target.value)} style={inputStyle} />
            <input placeholder="Department" value={department}
              onChange={e => setDepartment(e.target.value)} style={inputStyle} />
            <div style={{ ...inputStyle, padding: "8px 12px" }}>
              <label style={{ color: "#64748b", fontSize: "13px" }}>Photo *</label>
              <input type="file" accept="image/*"
                onChange={e => setPhoto(e.target.files[0])}
                style={{ display: "block", marginTop: "6px", color: "white" }} />
            </div>
            {message && (
              <div style={{ color: message.startsWith("✅") ? "#34d399" : "#f87171", fontSize: "13px" }}>
                {message}
              </div>
            )}
            <button onClick={handleSubmit} disabled={loading} style={{
              background: "#7c3aed", color: "white", border: "none",
              padding: "12px", borderRadius: "8px", cursor: "pointer", fontSize: "15px"
            }}>
              {loading ? "⏳ Adding..." : "➕ Add Employee"}
            </button>
          </div>
        </div>

        {/* Employees List */}
        <div style={{ flex: 1, background: "#1e293b", borderRadius: "12px", padding: "24px" }}>
          <h3 style={{ color: "white", marginBottom: "16px" }}>
            All Employees ({employees.length})
          </h3>
          {employees.length === 0 ? (
            <p style={{ color: "#64748b" }}>No employees yet</p>
          ) : (
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ color: "#64748b", fontSize: "13px" }}>
                  <th style={{ textAlign: "left", padding: "8px" }}>Name</th>
                  <th style={{ textAlign: "left", padding: "8px" }}>Department</th>
                  <th style={{ textAlign: "left", padding: "8px" }}>Email</th>
                  <th style={{ textAlign: "left", padding: "8px" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {employees.map(emp => (
                  <tr key={emp.id} style={{ borderTop: "1px solid #0f172a" }}>
                    <td style={{ padding: "12px 8px", color: "white" }}>👤 {emp.name}</td>
                    <td style={{ padding: "12px 8px", color: "#94a3b8" }}>{emp.department || "—"}</td>
                    <td style={{ padding: "12px 8px", color: "#94a3b8" }}>{emp.email || "—"}</td>
                    <td style={{ padding: "12px 8px" }}>
                      <button onClick={() => handleDelete(emp.id, emp.name)} style={{
                        background: "#450a0a", color: "#f87171", border: "1px solid #f87171",
                        padding: "4px 12px", borderRadius: "6px", cursor: "pointer", fontSize: "12px"
                      }}>🗑 Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}