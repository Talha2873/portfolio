import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Hero } from "./Pages/Hero";
import { About } from "./Pages/About";
import { Skills } from "./Pages/Skills";
import { Services } from "./Pages/Services";
import { Experience } from "./Pages/Experience";
import { Projects } from "./Pages/Projects";
import { Timeline } from "./Pages/Timeline";
import { Testimonials } from "./Pages/Testimonials";
import { FAQ } from "./Pages/FAQ";
import { Contact } from "./Pages/Contact";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Services />
        <Experience />
        <Projects />
        <Timeline />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
