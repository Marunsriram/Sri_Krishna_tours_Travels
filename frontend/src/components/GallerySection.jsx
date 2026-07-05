function GallerySection() {

  const gallery = [
    { type: "image", src: "/images/gallery/gallery1.jpg" },
    { type: "image", src: "/images/gallery/gallery2.jpg" },
    { type: "image", src: "/images/gallery/gallery3.jpg" },
    { type: "image", src: "/images/gallery/gallery4.jpg" },
    { type: "image", src: "/images/gallery/gallery5.jpg" },

    // Change this path if your video is in another folder
    { type: "video", src: "images/gallery/video1.mp4" }
  ];

  return (
    <section id="gallery" className="gallery-section">

      <div className="section-title">
        <h2>Gallery</h2>
        <p>Some beautiful moments from our journeys</p>
      </div>

      <div className="gallery-grid">

        {gallery.map((item, index) => (

          <div className="gallery-card" key={index}>

            {item.type === "image" ? (

              <img
                src={item.src}
                alt={`Gallery ${index + 1}`}
              />

            ) : (

              <video
                src={item.src}
                controls
                muted
                playsInline
                preload="metadata"
              />

            )}

          </div>

        ))}

      </div>

    </section>
  );
}

export default GallerySection;