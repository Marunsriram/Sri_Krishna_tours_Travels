function ReviewsSection() {

  const reviews = [

    {
      name: "Arun Kumar",
      review: "Excellent service and very comfortable journey."
    },

    {
      name: "Priya",
      review: "Clean vehicles and friendly driver."
    },

    {
      name: "Rahul",
      review: "Affordable price and on-time pickup."
    }

  ];

  return (

    <section className="reviews-section">

      <div className="section-title">

        <h2>Customer Reviews</h2>

        <p>What our customers say</p>

      </div>

      <div className="review-grid">

        {reviews.map((item, index) => (

          <div className="review-card" key={index}>

            <h3>{item.name}</h3>

            <p>{item.review}</p>

            <span>★★★★★</span>

          </div>

        ))}

      </div>

    </section>

  );

}

export default ReviewsSection;