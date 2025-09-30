import Hero from "./components/sections/Hero.tsx";
import About from "./components/sections/About.tsx";
import Navbar from "./components/sections/Navbar.tsx";
import Features from "./components/sections/Features.tsx";
import Story from "./components/sections/Story.tsx";
import Contact from "./components/sections/Contact.tsx";
import Footer from "./components/sections/Footer.tsx";

const App = () => {
  return (
    <main className="relative min-h-screen w-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Features />
      <Story />
      <Contact />
      <Footer />
    </main>
  );
};
export default App;
