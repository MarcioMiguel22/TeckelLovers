import React from 'react';
import './Hero.css';

const Hero: React.FC = () => {
  const scrollToAbout = () => {
    const element = document.querySelector('#about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1>Bem-vindos ao TeckelLovers</h1>
        <p>O mundo maravilhoso dos Teckels (Dachshunds)</p>
        <button className="cta-button" onClick={scrollToAbout}>
          Descubra Mais
        </button>
      </div>
    </section>
  );
};

export default Hero;
