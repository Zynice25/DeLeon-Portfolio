import Navbar from "./components/Navbar";
import Home from "./components/Main Content/Home";
import About from "./components/Main Content/About";
import Skills from "./components/Main Content/Skills";
import Projects from "./components/Main Content/Projects";
import Contact from "./components/Main Content/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-[#050816]">
      <Navbar />

      <Home />

      <About />

      <Skills />

      <Projects />

      <Contact />

      <Footer />
    </div>
  );
}

export default App;
