
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

 const handleLogout = () => {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("user");

  alert("Logout Successfully!");
  navigate("/login");
};

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        AutoCare
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/services">Services</Link>
        <Link to="/register-vehicle">Register Vehicle</Link>
        <Link to="/my-vehicles">My Vehicles</Link>
        <Link to="/booking">Book Service</Link>
        <Link to="/about">About Us</Link>

        {isLoggedIn ? (
          <button onClick={handleLogout}>
            Logout
          </button>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;

