import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import TeckelTypes from './components/TeckelTypes';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <About />
      <TeckelTypes />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
