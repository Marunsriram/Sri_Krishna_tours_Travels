import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import WhatsAppButton from "../components/WhatsAppButton";
import { useBooking } from "../context/BookingContext";

function BookingForm() {

    const navigate = useNavigate();

    const { booking, setBooking } = useBooking();

    const today = new Date().toISOString().split("T")[0];

    const handleSubmit = () => {

        if (booking.name.trim().length < 3) {
            alert("Please enter your full name.");
            return;
        }

        if (!/^[0-9]{10}$/.test(booking.phone)) {
            alert("Please enter a valid 10 digit phone number.");
            return;
        }

        if (Number(booking.persons) <= 0) {
            alert("Please enter valid number of persons.");
            return;
        }

        navigate("/confirmation");

    };

    return (

        <>

            <Navbar />

            <section className="booking-form-page">

                <div className="booking-form-card">

                    <h1>Booking Details</h1>

                    <input
                        type="text"
                        placeholder="Full Name"
                        value={booking.name}
                        onChange={(e) =>
                            setBooking({
                                ...booking,
                                name: e.target.value
                            })
                        }
                    />

                    <input
                        type="tel"
                        placeholder="Phone Number"
                        maxLength="10"
                        value={booking.phone}
                        onChange={(e) =>
                            setBooking({
                                ...booking,
                                phone: e.target.value.replace(/\D/g, "")
                            })
                        }
                    />

                    <input
                        type="number"
                        min="1"
                        placeholder="Number of Persons"
                        value={booking.persons}
                        onChange={(e) =>
                            setBooking({
                                ...booking,
                                persons: e.target.value
                            })
                        }
                    />

                    <input
                        type="date"
                        min={today}
                        value={booking.date}
                        onChange={(e)=>
                            setBooking({
                                ...booking,
                                date:e.target.value
                            })
                        }
                    />

                    <button onClick={handleSubmit}>

                        Continue

                    </button>

                </div>

            </section>

            <WhatsAppButton />

        </>

    );

}

export default BookingForm;