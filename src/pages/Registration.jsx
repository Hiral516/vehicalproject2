
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Registration() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const existingUser = localStorage.getItem("registeredUser");

    if (existingUser) {
      alert("Account already registered. Please Login.");
      navigate("/login");
      return;
    }

    const user = {
      name: form.name,
      email: form.email,
      phone: form.phone,
      password: form.password
    };

    localStorage.setItem(
      "registeredUser",
      JSON.stringify(user)
    );

    alert("Registration Successful! Please Login.");

    navigate("/login");
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>Create Account</h1>
        <p>Register to AutoCare</p>

        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Full Name"
            onChange={e => setForm({...form, name:e.target.value})}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            onChange={e => setForm({...form, email:e.target.value})}
            required
          />

          <input
            name="phone"
            placeholder="Phone Number"
            pattern="[0-9]{10}"
            onChange={e => setForm({...form, phone:e.target.value})}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            minLength="6"
            onChange={e => setForm({...form, password:e.target.value})}
            required
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            onChange={e => setForm({...form, confirmPassword:e.target.value})}
            required
          />

          <button type="submit">Register Now</button>
        </form>

        <p className="auth-link">
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Registration;
