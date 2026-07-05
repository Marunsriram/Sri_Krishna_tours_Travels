import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import PackageSection from "../components/PackageSection";
import VehicleSection from "../components/VehicleSection";
import GallerySection from "../components/GallerySection";
import ReviewsSection from "../components/ReviewsSection";
import AchievementSection from "../components/AchievementSection";
import AboutSection from "../components/AboutSection";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import ScrollTop from "../components/ScrollTop";

function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <PackageSection />

      <VehicleSection />

      <GallerySection />

      <ReviewsSection />

      <AchievementSection />

      <AboutSection />

      <Footer />

      <WhatsAppButton />

      <ScrollTop />
    </>
  );
}

export default Home;