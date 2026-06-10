import React, { useState } from "react";

function Appointment() {
  const [doctor, setDoctor] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const bookAppointment = () => {
    if (!doctor || !date || !time) {
      alert("Fill all fields");
      return;
    }
    alert(`Appointment booked with ${doctor}`);
  };

  return (
    <div>
      <h2>Book Appointment</h2>

      <input
        placeholder="Doctor Name"
        onChange={(e) => setDoctor(e.target.value)}
      />

      <input
        type="date"
        onChange={(e) => setDate(e.target.value)}
      />

      <input
        type="time"
        onChange={(e) => setTime(e.target.value)}
      />

      <button onClick={bookAppointment}>Book</button>
    </div>
  );
}

export default Appointment;