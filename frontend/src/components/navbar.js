import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">Attendance System</Link>
        <div>
          <Link className="nav-link d-inline" to="/">Login</Link>
          <Link className="nav-link d-inline" to="/register">Register</Link>
          <Link className="nav-link d-inline" to="/attendance">Attendance</Link>
          <Link className="nav-link d-inline" to="/leave">Leave</Link>
          <Link className="nav-link d-inline" to="/admin">Admin</Link>
          <Link className="nav-link d-inline" to="/employee">Employee</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
