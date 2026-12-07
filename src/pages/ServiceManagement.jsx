
function ServiceManagement() {
  const services = [
    "General Service",
    "Oil Change",
    "Engine Repair",
    "Brake Repair"
  ];

  return (
    <div className="container">
      <h1>Service Management</h1>

      <button>Add New Service</button>

      {services.map((service, i) => (
        <div className="card" key={i}>
          {service}
          <button>Edit</button>
          <button>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default ServiceManagement;
