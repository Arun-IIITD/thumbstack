import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Cards from "./components/Cards/Cards";
import Ecosystem from "./components/Ecosystem/Ecosystem"
import Roadmap from "./components/Roadmap/Roadmap";
import Footer from "./components/Footer/Footer";
import AboutEurope from "./components/Europe/AboutEurope";
import SiteFooter from "./components/SiteFooter/Sitefooter";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Ecosystem />
      
      <Cards />
      <AboutEurope />
      <Roadmap />
      <Footer />
      <SiteFooter />
    </>
  );
}
