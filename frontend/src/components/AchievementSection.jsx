function AchievementSection() {

  const achievements = [

    {
      number: "5000+",
      title: "Happy Customers"
    },

    {
      number: "10+",
      title: "Years Experience"
    },

    {
      number: "30+",
      title: "Vehicles"
    },

    {
      number: "24/7",
      title: "Customer Support"
    }

  ];

  return (

    <section className="achievement-section">

      <div className="section-title">

        <h2>Our Achievements</h2>

      </div>

      <div className="achievement-grid">

        {achievements.map((item, index) => (

          <div className="achievement-card" key={index}>

            <h1>{item.number}</h1>

            <p>{item.title}</p>

          </div>

        ))}

      </div>

    </section>

  );

}

export default AchievementSection;