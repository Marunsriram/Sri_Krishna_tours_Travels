import vehicles from "../data/vehicles";

function VehicleSection() {
    return (
        <section id="vehicles" className="home-vehicles">

            <div className="section-title">
                <h2>Our Vehicles</h2>
                <p>Choose from our comfortable and well-maintained fleet</p>
            </div>

            <div className="vehicle-home-grid">

                {vehicles.map((vehicle) => (

                    <div className="vehicle-home-card" key={vehicle.id}>

                        <img
                            src={vehicle.image}
                            alt={vehicle.name}
                            onError={(e)=>{
                                e.target.src="/images/vehicles/placeholder.jpg";
                            }}
                        />

                        <div className="vehicle-home-details">

                            <h3>{vehicle.name}</h3>

                            <span className="capacity-badge">
                                {vehicle.capacity}
                            </span>

                        </div>

                    </div>

                ))}

            </div>

        </section>
    );
}

export default VehicleSection;