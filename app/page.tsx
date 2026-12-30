import Loader from "./components/Loader";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import WorkSection from "./components/WorkSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Loader />
      <Hero />
      <AboutSection />
      <WorkSection />
      <ContactSection />
      <Footer />
    </>
  );
}