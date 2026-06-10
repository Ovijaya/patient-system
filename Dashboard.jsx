import React from "react";

function Dashboard() {
  const user = {
    name: "John Doe",
    age: 30,
  };

  const appointments = [
    { doctor: "Dr. Smith", date: "2026-06-10", time: "10:00 AM" },
    { doctor: "Dr. Alex", date: "2026-06-12", time: "2:00 PM" },
  ];

  return (
    <div>
      <h2>Dashboard</h2>

      <h3>User Info</h3>
      <p>Name: {user.name}</p>
      <p>Age: {user.age}</p>

      <h3>Upcoming Appointments</h3>
      <ul>
        {appointments.map((a, i) => (
          <li key={i}>
            {a.doctor} - {a.date} at {a.time}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;