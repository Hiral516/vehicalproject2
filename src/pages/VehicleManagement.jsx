
function VehicleManagement() {
  const vehicles = [
    { id: 1, owner: "Rahul", number: "GJ01AB1234", model: "Swift" },
    { id: 2, owner: "Amit", number: "GJ01CD5678", model: "Honda Activa" }
  ];

  return (
    <div className="container">
      <h1>Vehicle Management</h1>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Owner</th>
            <th>Number</th>
            <th>Model</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {vehicles.map(v => (
            <tr key={v.id}>
              <td>{v.id}</td>
              <td>{v.owner}</td>
              <td>{v.number}</td>
              <td>{v.model}</td>
              <td>
                <button>Edit</button>
                <button>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default VehicleManagement;
