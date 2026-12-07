

import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <h1>Professional Vehicle Service Center</h1>
        <p>
          Keep your vehicle running smoothly with our
          professional maintenance and repair services.
        </p>
        <Link to="/booking" className="btn">
          Book Appointment
        </Link>
      </section>

      <section className="features">
        <h2>Why Choose AutoCare?</h2>
        <div className="cards">
          <div className="card">Expert Mechanics</div>
          <div className="card">Quality Service</div>
          <div className="card">Affordable Pricing</div>
        </div>
      </section>
    </div>
  );
}

export default Home;
