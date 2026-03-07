import React, { useState, useEffect } from "react";
import API from "../services/api";

function EmployeeDashboard() {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [leaveReason, setLeaveReason] = useState("");

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const res = await API.get("/attendance/history");
        setAttendance(res.data);
      } catch (err) {
        console.error("Error fetching attendance", err);
        alert("Failed to load attendance history");
      } finally {
        setLoading(false);
      }
    };
    fetchAttendance();
  }, []);

  const markAttendance = async () => {
    try {
      await API.post("/attendance/mark");
      alert("Attendance marked successfully!");
    } catch (err) {
      alert(err.response?.data?.message || "Error marking attendance");
    }
  };

  const applyLeave = async () => {
    try {
      await API.post("/leave/apply", { reason: leaveReason });
      alert("Leave applied successfully!");
      setLeaveReason("");
    } catch (err) {
      alert(err.response?.data?.message || "Error applying leave");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Employee Dashboard</h2>
      <button className="btn btn-primary me-2" onClick={markAttendance}>
        Mark Attendance
      </button>

      <div className="mt-3">
        <input
          type="text"
          placeholder="Leave reason"
          className="form-control mb-2"
          value={leaveReason}
          onChange={(e) => setLeaveReason(e.target.value)}
        />
        <button className="btn btn-warning" onClick={applyLeave}>
          Apply Leave
        </button>
      </div>

      <h4 className="mt-4">Attendance History</h4>
      {loading ? (
        <p>Loading attendance...</p>
      ) : (
        <ul>
          {attendance.map((a, i) => (
            <li key={i}>
              {a.date} - {a.status}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default EmployeeDashboard;
