import React, { useState } from "react";
import Input from "../components/Input";
import Button from "../components/Button";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleRegister = () => {
    if (!name || !email) {
      alert("Fill all fields");
      return;
    }
    alert("Registered Successfully");
  };

  return (
    <div>
      <h2>Register</h2>

      <Input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <Input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <Button text="Register" onClick={handleRegister} />
    </div>
  );
}

export default Register;