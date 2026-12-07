import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Footer from "./components/Footer.jsx";
import StickyActionBar from "./components/StickyActionBar.jsx";
import AboutSection from "./sections/AboutSection.jsx";
import ServicesSection from "./sections/ServicesSection.jsx";
import ContactSection from "./sections/ContactSection.jsx";
import FAQSection from "./sections/FAQSection.jsx";
import WhoWeServeSection from "./sections/WhoWeServeSection.jsx";
import LocationSection from "./sections/LocationSection.jsx";

export default function App() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <WhoWeServeSection />
        <AboutSection />
        <ServicesSection />
        <ContactSection />
        <LocationSection />
        <FAQSection />
      </main>
      <Footer />
      <StickyActionBar />
    </>
  );
}
