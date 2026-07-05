function PackageSection() {

    const packages = [

        {
            id: 1,
            title: "Rameswaram Temple Tour",
            image: "/images/packages/package1.jpg"
        },

        {
            id: 2,
            title: "Madurai One Day Trip",
            image: "/images/packages/package2.jpg"
        },

        {
            id: 3,
            title: "Kanyakumari Tour",
            image: "/images/packages/package3.jpg"
        },

        {
            id: 4,
            title: "Custom Family Tour",
            image: "/images/packages/package4.jpg"
        }

    ];

    return (

        <section id="packages" className="packages">

            <div className="section-title">

                <h2>Our Tour Packages</h2>

                <p>Choose your favourite destination</p>

            </div>

            <div className="package-grid">

                {packages.map((item) => (

                    <div className="package-card" key={item.id}>

                        <img src={item.image} alt={item.title} />

                        <div className="package-overlay">

                            <h3>{item.title}</h3>

                        </div>

                    </div>

                ))}

            </div>

        </section>

    );

}

export default PackageSection;