import HeroSection from "@/components/sections/HeroSection";
import MenuSection from "@/components/sections/MenuSection";
import OrderSection from "@/components/sections/OrderSection";
import TableBookingSection from "@/components/sections/TableBookingSection";
import AboutSection from "@/components/sections/AboutSection";
import GallerySection from "@/components/sections/GallerySection";
import FeedbackSection from "@/components/sections/FeedbackSection";
import ContactSection from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <div id="home" data-webild-section="Hero" data-section="hero">
        <HeroSection />
      </div>

      <div id="menu" data-webild-section="Menu" data-section="menu">
        <MenuSection />
      </div>

      <div id="order" data-webild-section="Order" data-section="order">
        <OrderSection />
      </div>

      <div id="booking" data-webild-section="TableBooking" data-section="booking">
        <TableBookingSection />
      </div>

      <div id="about" data-webild-section="About" data-section="about">
        <AboutSection />
      </div>

      <div id="gallery" data-webild-section="Gallery" data-section="gallery">
        <GallerySection />
      </div>

      <div id="feedback" data-webild-section="Feedback" data-section="feedback">
        <FeedbackSection />
      </div>

      <div id="contact" data-webild-section="Contact" data-section="contact">
        <ContactSection />
      </div>
    </>
  );
}
