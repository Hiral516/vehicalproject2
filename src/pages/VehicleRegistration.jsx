
import { useState } from "react";

function VehicleRegistration() {
  const [vehicle, setVehicle] = useState({
    vehicle_name: "",
    vehicle_number: "",
    vehicle_type: ""
  });

  const [message, setMessage] = useState("");

  function handleChange(e) {
    setVehicle({
      ...vehicle,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("Saving vehicle...");

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/vehicles/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(vehicle)
        }
      );

      const data = await response.json();

     
      

      if (response.ok && data.success) {
        setMessage("Vehicle registered successfully!");

         setVehicle({
           vehicle_name: "",
          vehicle_number: "",
          vehicle_type: ""
  });

  // Registration complete
  window.location.href = "/my-vehicles";
}
      else {
        setMessage(data.message || "Registration failed!");
      }

    } catch (error) {
      console.error(error);
      setMessage("Server connection failed!");
    }
  }

  return (
    <div className="container">
      <h1>Vehicle Registration</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="vehicle_name"
          placeholder="Vehicle Name"
          value={vehicle.vehicle_name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="vehicle_number"
          placeholder="Vehicle Number"
          value={vehicle.vehicle_number}
          onChange={handleChange}
          required
        />

        <select
          name="vehicle_type"
          value={vehicle.vehicle_type}
          onChange={handleChange}
          required
        >
          <option value="">Select Vehicle Type</option>
          <option value="Car">Car</option>
          <option value="Bike">Bike</option>
          <option value="Scooter">Scooter</option>
        </select>

        <button type="submit">
          Register Vehicle
        </button>

      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default VehicleRegistration;
