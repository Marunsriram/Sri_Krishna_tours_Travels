import Slideshow from "./Slideshow";
import BookingPopup from "./BookingPopup";

function Hero() {

  return (

    <section id="home" className="hero">

      <Slideshow />

      <div className="hero-overlay">

        <h1>
          Your Journey Begins Here
        </h1>

        <p>
          Safe • Comfortable • Affordable
        </p>

      </div>

      <BookingPopup />

    </section>

  );

}

export default Hero;