import React from 'react';
import './About.css';

const About: React.FC = () => {
  const facts = [
    '🎯 Originalmente criados para caçar texugos (Dachs = texugo em alemão)',
    '❤️ Leais, corajosos e extremamente afetuosos com a família',
    '🎨 Três tipos de pelagem: pelo curto (ras), pelo longo e pelo duro',
    '📏 Três tamanhos: Standard, Miniatura (Nain) e Kaninchen (mais pequeno)',
    '🌈 Várias cores: fauve (fulvo), bringé, preto e castanho, chocolate',
    '⭐ Inteligentes, determinados e com forte personalidade'
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <h2>Sobre os Teckels</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              Os Teckels, também conhecidos como Dachshunds ou "cães-salsicha",
              são uma raça alemã fascinante com mais de 600 anos de história.
            </p>
            <p>
              Caracterizam-se pelo corpo alongado, pernas curtas, peito profundo
              e uma personalidade corajosa que desafia o seu pequeno tamanho.
              São cães de caça especializados, originalmente criados para entrar
              em tocas de texugos.
            </p>
            <ul className="teckel-facts">
              {facts.map((fact, index) => (
                <li key={index}>{fact}</li>
              ))}
            </ul>
          </div>
          <div className="about-image">
            <img
              src="https://elevageduchemindelespoir.com/wp-content/uploads/2025/03/IMG_1734-scaled.jpeg"
              alt="Teckel de pelo longo"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
