import { useState } from "react";
import { registerUser } from "../../api/auth.api";

const Register = () => {
  const [form, setForm] = useState({});

  const submit = async () => {
    await registerUser(form);
    alert("Registered");
  };

  return (
    <div style={{ maxWidth: 400, margin: "auto" }}>
      <h2>Register</h2>
      <input placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input type="password" placeholder="Password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
      <button onClick={submit}>Register</button>
    </div>
  );
};

export default Register;
