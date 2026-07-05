import { BrowserRouter, Routes, Route } from "react-router-dom";

import { BookingProvider } from "./context/BookingContext";

import Home from "./pages/Home";
import VehicleList from "./pages/VehicleList";
import BookingForm from "./pages/BookingForm";
import BookingConfirmation from "./pages/BookingConfirmation";

function App() {
    return (
        <BookingProvider>
            <BrowserRouter>

                <Routes>

                    <Route path="/" element={<Home />} />
                    <Route path="/vehicles" element={<VehicleList />} />
                    <Route path="/booking" element={<BookingForm />} />
                    <Route path="/confirmation" element={<BookingConfirmation />} />

                </Routes>

            </BrowserRouter>
        </BookingProvider>
    );
}

export default App;