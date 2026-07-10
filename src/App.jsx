import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import About from './components/About';
import Casestudy from './pages/Casestudy';
import Contact from './pages/Contact';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';

export default function App() {
  return (
    <div className="bg-[#0d0f12]">
      <Router>
      <Navbar />
      <Routes>
        <Route 
          path="/" 
          element={
            <>
              <Hero />
              <Projects />
              <About />
              <Testimonials />
            </>
          } 
        />
        <Route path="/case-studies" element={<Casestudy />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </Router>
    </div>
  );
}