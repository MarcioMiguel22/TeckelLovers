import React from 'react';
import './Footer.css';

const LINKS = [
  { id: 'about', label: 'Sobre' },
  { id: 'types', label: 'Tipos' },
  { id: 'gallery', label: 'Galeria' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contacto' },
];

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer>
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-logo">🐕 TeckelLovers</div>
          <p>
            Um cantinho dedicado aos carismáticos cães-salsicha e a todos os que
            os adoram.
          </p>
        </div>

        <nav className="footer-links" aria-label="Ligações do rodapé">
          <h4>Explorar</h4>
          <ul>
            {LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.id);
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-social">
          <h4>Segue-nos</h4>
          <div className="social-icons">
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('contact'); }} aria-label="Instagram">📸</a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('contact'); }} aria-label="Facebook">👍</a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('contact'); }} aria-label="Email">✉️</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} TeckelLovers · Feito com ❤️ para amantes de Teckels</p>
      </div>
    </footer>
  );
};

export default Footer;
