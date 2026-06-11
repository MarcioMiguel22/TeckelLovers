import React from 'react';
import Reveal from './Reveal';
import './About.css';

const FACTS = [
  '🎯 Originalmente criados para caçar texugos (Dachs = texugo em alemão)',
  '❤️ Leais, corajosos e extremamente afetuosos com a família',
  '🎨 Três tipos de pelagem: pelo curto (ras), pelo longo e pelo duro',
  '📏 Três tamanhos: Standard, Miniatura (Nain) e Kaninchen (o mais pequeno)',
  '🌈 Várias cores: fauve, bringé, preto e castanho, chocolate',
  '⭐ Inteligentes, determinados e com forte personalidade',
];

const STATS = [
  { value: '600+', label: 'Anos de história' },
  { value: '3', label: 'Tipos de pelagem' },
  { value: '3', label: 'Tamanhos' },
  { value: '∞', label: 'Amor por dar' },
];

const About: React.FC = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <Reveal>
          <h2 className="section-title">Sobre os Teckels</h2>
          <p className="section-subtitle">
            Pequenos no tamanho, gigantes em personalidade.
          </p>
        </Reveal>

        <div className="about-content">
          <Reveal className="about-text">
            <p>
              Os Teckels, também conhecidos como <strong>Dachshunds</strong> ou
              "cães-salsicha", são uma raça alemã fascinante com mais de 600 anos
              de história.
            </p>
            <p>
              Caracterizam-se pelo corpo alongado, pernas curtas, peito profundo e
              uma personalidade corajosa que desafia o seu pequeno tamanho. São cães
              de caça especializados, originalmente criados para entrar em tocas de
              texugos.
            </p>
            <ul className="teckel-facts">
              {FACTS.map((fact, index) => (
                <li key={index}>{fact}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="about-image" delay={0.15}>
            <img
              src="https://elevageduchemindelespoir.com/wp-content/uploads/2025/03/IMG_1734-scaled.jpeg"
              alt="Teckel de pelo longo deitado ao sol"
              loading="lazy"
            />
          </Reveal>
        </div>

        <Reveal className="stats-strip" delay={0.1}>
          {STATS.map((stat) => (
            <div className="stat" key={stat.label}>
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
};

export default About;
