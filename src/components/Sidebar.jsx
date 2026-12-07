
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>Admin Panel</h2>

      <Link to="/">Dashboard</Link>
      <Link to="/service-management">Service Management</Link>
      <Link to="/vehicle-management">Vehicle Management</Link>
      <Link to="/appointment-management">Appointment Management</Link>
    </aside>
  );
}

export default Sidebar;
