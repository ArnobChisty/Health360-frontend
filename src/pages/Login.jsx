import { useState } from "react";
import { API } from "../api/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("username", email);
    formData.append("password", password);

    const res = await API.post("/auth/login", formData);

    localStorage.setItem("token", res.data.access_token);
    localStorage.setItem("role", res.data.role);

    if (res.data.role === "patient") {
      window.location.href = "/patient";
    } else {
      window.location.href = "/doctor";
    }
  };

  return (
    <div>
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <input type="email" placeholder="Email"
          value={email} onChange={e => setEmail(e.target.value)} />

        <input type="password" placeholder="Password"
          value={password} onChange={e => setPassword(e.target.value)} />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}
