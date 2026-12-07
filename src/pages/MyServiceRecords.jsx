
function MyServiceRecords() {
  const records = [
    { id: 1, vehicle: "GJ01AB1234", service: "Oil Change", date: "2026-11-20", status: "Completed" },
    { id: 2, vehicle: "GJ01CD5678", service: "General Service", date: "2026-12-01", status: "Pending" }
  ];

  return (
    <div className="container">
      <h1>My Service Records</h1>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Vehicle</th>
            <th>Service</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {records.map(record => (
            <tr key={record.id}>
              <td>{record.id}</td>
              <td>{record.vehicle}</td>
              <td>{record.service}</td>
              <td>{record.date}</td>
              <td>{record.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MyServiceRecords;
