import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#ddd" }}>
      <Link to="/">Login</Link> |{" "}
      <Link to="/register">Register</Link> |{" "}
      <Link to="/dashboard">Dashboard</Link> |{" "}
      <Link to="/appointment">Appointment</Link> |{" "}
      <Link to="/prescriptions">Prescriptions</Link>
    </nav>
  );
}

export default Navbar;