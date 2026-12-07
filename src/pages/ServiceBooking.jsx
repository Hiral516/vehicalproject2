
import { useState } from "react";
import { useLocation } from "react-router-dom";

function ServiceBooking() {
  const location = useLocation();

  const [form, setForm] = useState({
    name: "",
    vehicle: "",
    service: location.state?.selectedService || "",
    date: "",
    time: ""
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("Booking appointment...");

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/appointments/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            customer_name: form.name,
            vehicle_number: form.vehicle,
            service: form.service,
            appointment_date: form.date,
            appointment_time: form.time
          })
        }
      );

      const data = await response.json();

      if (response.ok && data.success) {
        setMessage("Appointment booked successfully!");

        setForm({
          name: "",
          vehicle: "",
          service: "",
          date: "",
          time: ""
        });
      } else {
        setMessage(data.message || "Booking failed!");
      }

    } catch (error) {
      console.error("Booking Error:", error);
      setMessage("Server connection failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>Book Service Appointment</h1>

      <form onSubmit={handleSubmit}>
        <label>Customer Name</label>
        <input
          name="name"
          placeholder="Enter Customer Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <label>Vehicle Number</label>
        <input
          name="vehicle"
          placeholder="Enter Vehicle Number"
          value={form.vehicle}
          onChange={handleChange}
          required
        />

        <label>Select Service</label>
        <select
          name="service"
          value={form.service}
          onChange={handleChange}
          required
        >
          <option value="">Select Service</option>
          <option>General Service</option>
          <option>Oil Change</option>
          <option>Engine Repair</option>
          <option>Brake Repair</option>
          <option>Car Washing</option>
          <option>Battery Service</option>
        </select>

        <label>Appointment Date</label>
        <input
          type="date"
          name="date"
          min={new Date().toISOString().split("T")[0]}
          value={form.date}
          onChange={handleChange}
          required
        />

        <label>Appointment Time</label>
        <input
          type="time"
          name="time"
          value={form.time}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Booking..." : "Confirm Booking"}
        </button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default ServiceBooking;

