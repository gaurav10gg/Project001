import Header from "./components/Header";
import Hero from "./components/Hero";
import Trust from "./components/Trust";
import About from "./components/About";
import Services from "./components/Services";
import Cosmetic from "./components/Cosmetic";
import Why from "./components/Why";
import BeforeAfter from "./components/BeforeAfter";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Trust />
        <About />
        <Services />
        <Cosmetic />
        <Why />
        <BeforeAfter />
        <Reviews />
        <Contact />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
