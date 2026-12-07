
function AppointmentManagement() {
  const appointments = [
    { id: 1, customer: "Rahul", vehicle: "GJ01AB1234", service: "Oil Change", status: "Pending" },
    { id: 2, customer: "Amit", vehicle: "GJ01CD5678", service: "Repair", status: "Completed" }
  ];

  return (
    <div className="container">
      <h1>Appointment Management</h1>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Vehicle</th>
            <th>Service</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {appointments.map(a => (
            <tr key={a.id}>
              <td>{a.id}</td>
              <td>{a.customer}</td>
              <td>{a.vehicle}</td>
              <td>{a.service}</td>
              <td>{a.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AppointmentManagement;
