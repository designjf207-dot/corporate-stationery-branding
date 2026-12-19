import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import LogoSection from "./components/LogoSection";
import Colors from "./components/Colors";
import Typography from "./components/Typography";
import Stationery from "./components/Stationery";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen" dir="rtl">
      <Navbar />
      <main>
        <Hero />
        <About />
        <LogoSection />
        <Colors />
        <Typography />
        <Stationery />
      </main>
      <Footer />
    </div>
  );
}
