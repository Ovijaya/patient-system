import React from "react";

function Prescriptions() {
  const prescriptions = [
    { medicine: "Paracetamol", dosage: "500mg" },
    { medicine: "Amoxicillin", dosage: "250mg" },
  ];

  return (
    <div>
      <h2>Prescriptions</h2>

      <ul>
        {prescriptions.map((p, i) => (
          <li key={i}>
            {p.medicine} - {p.dosage}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Prescriptions;