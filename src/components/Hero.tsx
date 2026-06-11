import React from 'react';
import './Hero.css';

const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero">
      <div className="hero-overlay" />

      {/* Patinhas decorativas a flutuar */}
      <span className="paw paw-1" aria-hidden="true">🐾</span>
      <span className="paw paw-2" aria-hidden="true">🐾</span>
      <span className="paw paw-3" aria-hidden="true">🐾</span>

      <div className="hero-content">
        <span className="hero-badge">🐕 Amantes de Teckels desde sempre</span>
        <h1>
          Bem-vindos ao <span className="highlight">TeckelLovers</span>
        </h1>
        <p>
          O mundo maravilhoso dos Teckels — os carismáticos cães-salsicha que
          conquistam corações com a sua coragem e ternura.
        </p>
        <div className="hero-actions">
          <button className="cta-button" onClick={() => scrollTo('about')}>
            Descobrir a raça
          </button>
          <button className="cta-button secondary" onClick={() => scrollTo('gallery')}>
            Ver galeria
          </button>
        </div>
      </div>

      <button
        className="scroll-indicator"
        onClick={() => scrollTo('about')}
        aria-label="Continuar para baixo"
      >
        <span></span>
      </button>
    </section>
  );
};

export default Hero;
