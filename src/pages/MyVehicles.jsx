

import { useEffect, useState } from "react";

function MyVehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    vehicle_number: "",
    vehicle_name: "",
    vehicle_type: ""
  });

  // FETCH VEHICLES
  const fetchVehicles = async () => {
    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/vehicles/"
      );

      const data = await response.json();

      if (response.ok && data.success) {
        setVehicles(data.vehicles);
      }
    } catch (error) {
      console.error("Error loading vehicles:", error);
    } finally {
      setLoading(false);
    }
  };

  // EDIT VEHICLE
  const handleEdit = (vehicle) => {
    setEditId(vehicle.id);

    setForm({
      vehicle_number: vehicle.vehicle_number,
      vehicle_name: vehicle.vehicle_name,
      vehicle_type: vehicle.vehicle_type
    });
  };

  // FORM CHANGE
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // UPDATE VEHICLE
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/vehicles/${editId}/update/`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(form)
        }
      );

      const data = await response.json();

      if (response.ok && data.success) {
        alert("Vehicle updated successfully!");

        setEditId(null);

        setForm({
          vehicle_number: "",
          vehicle_name: "",
          vehicle_type: ""
        });

        fetchVehicles();
      } else {
        alert(data.message || "Update failed!");
      }
    } catch (error) {
      console.error("Update Error:", error);
      alert("Server connection failed!");
    }
  };

  // CANCEL EDIT
  const handleCancel = () => {
    setEditId(null);

    setForm({
      vehicle_number: "",
      vehicle_name: "",
      vehicle_type: ""
    });
  };

  // DELETE VEHICLE
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this vehicle?")) {
      return;
    }

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/vehicles/${id}/`,
        {
          method: "DELETE"
        }
      );

      const data = await response.json();

      if (response.ok && data.success) {
        alert("Vehicle deleted successfully!");
        fetchVehicles();
      } else {
        alert(data.message || "Delete failed!");
      }
    } catch (error) {
      console.error(error);
      alert("Server connection failed!");
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  return (
    <div className="container">

      <h1>My Vehicles</h1>

      <a href="/register-vehicle">Add New Vehicle</a>

      {/* EDIT FORM */}
      {editId !== null && (
        <form onSubmit={handleUpdate}>
          <h2>Edit Vehicle</h2>

          <label>Vehicle Number</label>
          <input
            type="text"
            name="vehicle_number"
            value={form.vehicle_number}
            onChange={handleChange}
            required
          />

          <label>Vehicle Model</label>
          <input
            type="text"
            name="vehicle_name"
            value={form.vehicle_name}
            onChange={handleChange}
            required
          />

          <label>Vehicle Type</label>
          <select
            name="vehicle_type"
            value={form.vehicle_type}
            onChange={handleChange}
            required
          >
            <option value="">Select Type</option>
            <option value="Bike">Bike</option>
            <option value="Scooter">Scooter</option>
            <option value="Car">Car</option>
          </select>

          <button
  type="submit"
  style={{ padding: "5px 10px", fontSize: "12px", width: "auto", marginRight: "8px" }}
>
  Update Vehicle
</button>

<button
  type="button"
  onClick={handleCancel}
  style={{ padding: "5px 10px", fontSize: "12px", width: "auto" }}
>
  Cancel
</button>
        </form>
      )}

      {loading ? (
        <p>Loading vehicles...</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Vehicle Number</th>
              <th>Model</th>
              <th>Type</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {vehicles.length > 0 ? (
              vehicles.map((vehicle) => (
                <tr key={vehicle.id}>
                  <td>{vehicle.id}</td>
                  <td>{vehicle.vehicle_number}</td>
                  <td>{vehicle.vehicle_name}</td>
                  <td>{vehicle.vehicle_type}</td>

                  <td>
                    <button
                      onClick={() => handleEdit(vehicle)}
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(vehicle.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">
                  No vehicles registered yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}

    </div>
  );
}

export default MyVehicles;
