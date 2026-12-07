
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const savedUser = localStorage.getItem("registeredUser");

    if (!savedUser) {
      alert("Please register first!");
      navigate("/register");
      return;
    }

    const user = JSON.parse(savedUser);

    if (
  email.trim().toLowerCase() === user.email.toLowerCase() &&
  password === user.password
) {
  localStorage.setItem("isLoggedIn", "true");
  localStorage.setItem("user", JSON.stringify(user));

  alert("Login Successful! Welcome to AutoCare.");

  navigate("/");
} else {
      alert("Invalid Email or Password!");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>Welcome Back!</h1>
        <p>Login to AutoCare Account</p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>
        </form>

        <p className="auth-link">
          Don't have an account?
          <Link to="/register"> Register Now</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
