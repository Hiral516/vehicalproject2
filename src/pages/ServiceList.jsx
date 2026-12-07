
import { useNavigate } from "react-router-dom";

function ServiceList() {
  const navigate = useNavigate();

  const services = [
    "General Service",
    "Oil Change",
    "Engine Repair",
    "Brake Repair",
    "Car Washing",
    "Battery Service"
  ];

  const bookNow = (service) => {
    navigate("/booking", {
      state: { selectedService: service }
    });
  };

  return (
    <div className="container">
      <h1>Available Services</h1>

      <div className="cards">
        {services.map((service, index) => (
          <div className="card" key={index}>
            <h3>{service}</h3>

            <p>
              Professional vehicle maintenance service.
            </p>

            <button onClick={() => bookNow(service)}>
              Book Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ServiceList;

