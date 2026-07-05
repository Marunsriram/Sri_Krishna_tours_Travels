import { useNavigate } from "react-router-dom";
import { useBooking } from "../context/BookingContext";

function BookingPopup() {

    const navigate = useNavigate();
    const { booking, setBooking } = useBooking();

    const today = new Date().toISOString().split("T")[0];

    const handleSearch = () => {

        if (!booking.pickup.trim()) {
            alert("Enter pickup location");
            return;
        }

        if (!booking.destination.trim()) {
            alert("Enter destination");
            return;
        }

        if (booking.pickup.trim().toLowerCase() === booking.destination.trim().toLowerCase()) {
            alert("Pickup and destination cannot be same");
            return;
        }

        if (!booking.date) {
            alert("Select travel date");
            return;
        }

        if (booking.date < today) {
            alert("Travel date cannot be in the past");
            return;
        }

        navigate("/vehicles");
    };

    return (
        <div className="booking-popup">

            <input
                type="text"
                placeholder="Pickup Location"
                value={booking.pickup}
                onChange={(e) =>
                    setBooking({ ...booking, pickup: e.target.value })
                }
            />

            <input
                type="text"
                placeholder="Destination"
                value={booking.destination}
                onChange={(e) =>
                    setBooking({ ...booking, destination: e.target.value })
                }
            />
            
            <input
                type="date"
                min={today}
                value={booking.date}
                onChange={(e) =>
                    setBooking({ ...booking, date: e.target.value })
                }
            />

            <button onClick={handleSearch}>
                Search Vehicle
            </button>

        </div>
    );
}

export default BookingPopup;