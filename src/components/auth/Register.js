import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      navigate("/login");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="login-container">
      <div  className="login-card">
        <h2 className="login-title">Register</h2>

        {error && <p style={{color:"red"}}>{error}</p>}

        <form onSubmit={handleRegister}>
          <div>
            <input
              className="login-input"
              type="email"
              placeholder="Enter Email"
              value={email}
              required
              onChange={(e)=>setEmail(e.target.value)}
            />
          </div>

          <div>
            <input
              className="login-input"
              type="password"
              placeholder="Enter Password"
              value={password}
              required
              onChange={(e)=>setPassword(e.target.value)}
            />
          </div>

          <br/>

          <button className="login-btn" type="submit">Register</button>
        </form>

        <p className="login-footer">
          Already have account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}