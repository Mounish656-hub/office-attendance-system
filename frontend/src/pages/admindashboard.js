import React, { useState, useEffect } from "react";
import API from "../services/api";

function AdminDashboard() {
  const [leaves, setLeaves] = useState([]);

  // Fetch all pending leaves when page loads
  useEffect(() => {
    const fetchLeaves = async () => {
      try {
        const res = await API.get("/admin/leaves");
        setLeaves(res.data);
      } catch (err) {
        console.error("Error fetching leaves", err);
      }
    };
    fetchLeaves();
  }, []);

  // Approve leave
  const approveLeave = async (id) => {
    try {
      await API.post(`/admin/leaves/${id}/approve`);
      alert("Leave approved!");
      setLeaves(leaves.filter((l) => l._id !== id)); // remove from list
    } catch (err) {
      alert("Error approving leave");
    }
  };

  // Reject leave
  const rejectLeave = async (id) => {
    try {
      await API.post(`/admin/leaves/${id}/reject`);
      alert("Leave rejected!");
      setLeaves(leaves.filter((l) => l._id !== id)); // remove from list
    } catch (err) {
      alert("Error rejecting leave");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Admin Dashboard</h2>
      <h4>Pending Leave Requests</h4>
      {leaves.length === 0 ? (
        <p>No pending leaves.</p>
      ) : (
        <ul className="list-group">
          {leaves.map((l) => (
            <li key={l._id} className="list-group-item d-flex justify-content-between align-items-center">
              <span>{l.user} - {l.reason}</span>
              <div>
                <button className="btn btn-success btn-sm me-2" onClick={() => approveLeave(l._id)}>Approve</button>
                <button className="btn btn-danger btn-sm" onClick={() => rejectLeave(l._id)}>Reject</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default AdminDashboard;
