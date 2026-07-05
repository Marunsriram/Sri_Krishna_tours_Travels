import { useNavigate } from "react-router-dom";
import { useBooking } from "../context/BookingContext";
import vehicles from "../data/vehicles";
import VehicleCard from "../components/VehicleCard";
import Navbar from "../components/Navbar";
import WhatsAppButton from "../components/WhatsAppButton";

function VehicleList() {
  const navigate = useNavigate();
  const { booking, setBooking } = useBooking();

  const selectVehicle = (vehicle) => {
    setBooking({
      ...booking,
      vehicle: vehicle.name,
      capacity: vehicle.capacity,
    });

    navigate("/booking");
  };

  return (
    <>
      <Navbar />

      <section className="vehicle-page">
        <div className="container">
          <h1>Select Your Vehicle</h1>

          <div className="vehicle-grid">
            {vehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                onSelect={() => selectVehicle(vehicle)}
              />
            ))}
          </div>
        </div>
      </section>

      <WhatsAppButton />
    </>
  );
}

export default VehicleList;