import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <p>&copy; {currentYear} TeckelLovers. Feito com ❤️ para amantes de Teckels</p>
    </footer>
  );
};

export default Footer;
