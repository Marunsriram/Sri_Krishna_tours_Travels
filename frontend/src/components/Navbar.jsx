import { useState } from "react";

function Navbar() {

    const [open, setOpen] = useState(false);

    const closeMenu = () => setOpen(false);

    return (
        <header className="navbar">

            <div className="logo-area">
                <img src="/images/logo.png" alt="logo" />
                <h2>Sree Krishna Tours & Travels</h2>
            </div>

            <nav className={`nav-links ${open ? "active" : ""}`}>

                <a href="#home" onClick={closeMenu}>Home</a>
                <a href="#packages" onClick={closeMenu}>Packages</a>
                <a href="#gallery" onClick={closeMenu}>Gallery</a>
                <a href="#about" onClick={closeMenu}>About</a>

            </nav>

            <div className="menu-btn" onClick={() => setOpen(!open)}>
                ☰
            </div>

        </header>
    );
}

export default Navbar;