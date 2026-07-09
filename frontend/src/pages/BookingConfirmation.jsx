import Navbar from "../components/Navbar";
import WhatsAppButton from "../components/WhatsAppButton";
import { useBooking } from "../context/BookingContext";

function BookingConfirmation() {

    const { booking } = useBooking();

    const ownerNumber = "919994404216";

    const confirmBooking = () => {

        const message = `*Sree Krishna Tours & Travels*

New Booking Request

Name : ${booking.name}

Phone : ${booking.phone}

Pickup : ${booking.pickup}

Destination : ${booking.destination}

Travel Date : ${booking.date}

Persons : ${booking.persons}

Vehicle : ${booking.vehicle}`;

        window.open(

            `https://wa.me/${ownerNumber}?text=${encodeURIComponent(message)}`,

            "_blank"

        );

    };

    return (

        <>

            <Navbar />

            <section className="confirmation-page">

                <div className="confirmation-card">

                    <h1>Confirm Booking</h1>

                    <table>

                        <tbody>

                            <tr>

                                <td>Name</td>

                                <td>{booking.name}</td>

                            </tr>

                            <tr>

                                <td>Phone</td>

                                <td>{booking.phone}</td>

                            </tr>

                            <tr>

                                <td>Pickup</td>

                                <td>{booking.pickup}</td>

                            </tr>

                            <tr>

                                <td>Destination</td>

                                <td>{booking.destination}</td>

                            </tr>

                            <tr>

                                <td>Date</td>

                                <td>{booking.date}</td>

                            </tr>

                            <tr>

                                <td>Persons</td>

                                <td>{booking.persons}</td>

                            </tr>

                            <tr>

                                <td>Vehicle</td>

                                <td>{booking.vehicle}</td>

                            </tr>

                        </tbody>

                    </table>

                    <button onClick={confirmBooking}>

                        Confirm Booking

                    </button>

                </div>

            </section>

            <WhatsAppButton />

        </>

    );

}

export default BookingConfirmation;