
function VehicleCard({ vehicle, onSelect }) {

  const imageFallback = (event) => {
    event.target.src = "/images/vehicles/placeholder.jpg";
  };

  return (
    <div className="vehicle-card">

      <div className="vehicle-image">
        <img
          src={vehicle.image}
          alt={vehicle.name}
          onError={imageFallback}
        />
      </div>

      <div className="vehicle-details">
        <h2>{vehicle.name}</h2>

        <span className="capacity-badge">
          {vehicle.capacity}
        </span>

        <button onClick={onSelect}>
          Select Vehicle
        </button>
      </div>

    </div>
  );
}

export default VehicleCard;