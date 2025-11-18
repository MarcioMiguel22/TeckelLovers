import React, { useState } from 'react';
import './Header.css';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMenuOpen(false); // Fecha o menu ao clicar
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header>
      <nav>
        <div className="logo">🐕 TeckelLovers</div>

        <button className="mobile-menu-toggle" onClick={toggleMenu} aria-label="Menu">
          <span className={isMenuOpen ? 'open' : ''}></span>
          <span className={isMenuOpen ? 'open' : ''}></span>
          <span className={isMenuOpen ? 'open' : ''}></span>
        </button>

        <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <li><a onClick={() => scrollToSection('#home')}>Início</a></li>
          <li><a onClick={() => scrollToSection('#about')}>Sobre</a></li>
          <li><a onClick={() => scrollToSection('#gallery')}>Galeria</a></li>
          <li><a onClick={() => scrollToSection('#contact')}>Contacto</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
