import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Portfolio from "./components/Portfolio";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Experience from "./components/Experience";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <div className="bg-[#1A1A1A]">
            <Navbar />
            <Hero />
            <div className="bg-[#1A1A1A]">
              <About />
              <Experience />
              <Portfolio />
              <Skills />
              <Education />
              <Contact />
            </div>
            <Footer />
          </div>
        } />
      </Routes>
    </Router>
  );
}

export default App;
