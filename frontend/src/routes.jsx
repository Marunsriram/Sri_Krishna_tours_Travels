import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import VehicleList from "./pages/VehicleList";
import BookingForm from "./pages/BookingForm";
import BookingConfirmation from "./pages/BookingConfirmation";

export default function RoutesFile() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/vehicles" element={<VehicleList />} />
      <Route path="/booking" element={<BookingForm />} />
      <Route path="/confirmation" element={<BookingConfirmation />} />
    </Routes>
  );
}