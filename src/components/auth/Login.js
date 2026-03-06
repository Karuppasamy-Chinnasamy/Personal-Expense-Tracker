import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase";
import { useNavigate } from "react-router-dom";
import './Login.css'

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async e => {
    e.preventDefault();
    await signInWithEmailAndPassword(auth, email, password);
    navigate("/");
  };

  return (
    <div className="login-container">
    <div className="login-card">
      <h2 className="login-title">Login</h2>
      <form onSubmit={handleLogin}>
        
        <input className="login-input" placeholder="Email" onChange={e => setEmail(e.target.value)} />
        <input
          className="login-input"
          type="password"
          placeholder="Password"
          onChange={e => setPassword(e.target.value)}
        />
        <button className="login-btn">Login</button>
      </form>
    </div>
    </div>
  );
}