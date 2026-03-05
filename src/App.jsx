import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Navbar from "./components/layouts/Navbar";

export default function App() {
  return (
    <>
    <Navbar/>
      <Hero />
      <Projects />
      <Skills />
      <About />
      <Contact />
    </>
  );
}