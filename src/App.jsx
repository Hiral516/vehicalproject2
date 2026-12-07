
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import ServiceList from "./pages/ServiceList";

import ServiceBooking from "./pages/ServiceBooking";
import MyServiceRecords from "./pages/MyServiceRecords";
import EditVehicle from "./pages/EditVehicle";
import ServiceManagement from "./pages/ServiceManagement";
import VehicleManagement from "./pages/VehicleManagement";
import AppointmentManagement from "./pages/AppointmentManagement";

import Registration from "./pages/Registration";
import Login from "./pages/Login";

import VehicleRegistration from "./pages/VehicleRegistration";
import MyVehicles from "./pages/MyVehicles";

import About from "./pages/About";

function ProtectedRoute({ children }) {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  return isLoggedIn === "true"
    ? children
    : <Navigate to="/login" replace />;
}

function ProjectLayout() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<ServiceList />} />
        <Route path="/register-vehicle" element={<VehicleRegistration />} />
        <Route path="/my-vehicles" element={<MyVehicles />} />
        <Route path="/booking" element={<ServiceBooking />} />
        <Route path="/my-records" element={<MyServiceRecords />} />
        <Route path="/edit-vehicle" element={<EditVehicle />} />
        <Route path="/service-management" element={<ServiceManagement />} />
        <Route path="/vehicle-management" element={<VehicleManagement />} />
        <Route path="/appointment-management" element={<AppointmentManagement />} />
        <Route path="/about" element={<About />} />
      </Routes>

      <Footer />
    </>
  );
}

function App() {
  return (
   <BrowserRouter>
  <Routes>

    {/* Registration & Login */}
    <Route path="/register" element={<Registration />} />

    <Route path="/login" element={<Login />} />

    {/* Vehicle Pages */}
    <Route
      path="/register-vehicle"
      element={
        <ProtectedRoute>
          <VehicleRegistration />
        </ProtectedRoute>
      }
    />

    <Route
      path="/my-vehicles"
      element={
        <ProtectedRoute>
          <MyVehicles />
        </ProtectedRoute>
      }
    />

    {/* Main Project */}
    <Route
      path="/*"
      element={
        <ProtectedRoute>
          <ProjectLayout />
        </ProtectedRoute>
      }
    />

  </Routes>
</BrowserRouter>
  );
}

export default App;
