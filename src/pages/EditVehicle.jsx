
import { useState } from "react";

function EditVehicle() {
  const [number, setNumber] = useState("GJ01AB1234");
  const [model, setModel] = useState("Swift");
  const [type, setType] = useState("Car");

  const handleUpdate = (e) => {
    e.preventDefault();
    alert("Vehicle Updated Successfully!");
  };

  return (
    <div className="container">
      <h1>Edit Vehicle Details</h1>

      <form onSubmit={handleUpdate}>
        <label>Vehicle Number</label>
        <input
          value={number}
          onChange={e => setNumber(e.target.value)}
          required
        />

        <label>Vehicle Model</label>
        <input
          value={model}
          onChange={e => setModel(e.target.value)}
          required
        />

        <label>Vehicle Type</label>
        <select value={type} onChange={e => setType(e.target.value)}>
          <option>Car</option>
          <option>Bike</option>
          <option>Scooter</option>
        </select>

        <button type="submit">Update Vehicle</button>
      </form>
    </div>
  );
}

export default EditVehicle;
