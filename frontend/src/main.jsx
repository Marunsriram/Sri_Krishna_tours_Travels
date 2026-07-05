import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// CSS imports
import "./styles/global.css";
import "./styles/navbar.css";
import "./styles/hero.css";
import "./styles/booking.css";
import "./styles/vehicle.css";
import "./styles/gallery.css";
import "./styles/footer.css";

ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);