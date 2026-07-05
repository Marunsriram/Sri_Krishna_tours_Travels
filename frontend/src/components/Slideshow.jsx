import { useEffect, useState } from "react";

const slides = [
    "/images/slideshow/slide1.jpg",
    "/images/slideshow/slide2.jpg",
    "/images/slideshow/slide3.jpg"
];

function Slideshow() {

    const [index, setIndex] = useState(0);

    useEffect(() => {

        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % slides.length);
        }, 4000);

        return () => clearInterval(interval);

    }, []);

    return (
        <div className="slideshow">

            {slides.map((img, i) => (
                <img
                    key={i}
                    src={img}
                    alt="slide"
                    className={i === index ? "slide active" : "slide"}
                />
            ))}

        </div>
    );
}

export default Slideshow;