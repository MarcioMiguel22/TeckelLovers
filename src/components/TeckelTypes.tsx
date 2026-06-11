import React from 'react';
import Reveal from './Reveal';
import './TeckelTypes.css';

interface TeckelType {
  id: number;
  title: string;
  description: string;
  icon: string;
}

const COAT_TYPES: TeckelType[] = [
  { id: 1, title: 'Pelo Curto (Ras)', description: 'Pelagem lisa, brilhante e densa. O tipo mais comum e fácil de cuidar.', icon: '✨' },
  { id: 2, title: 'Pelo Longo', description: 'Pelagem macia e sedosa, mais longa nas orelhas, peito e cauda.', icon: '🌟' },
  { id: 3, title: 'Pelo Duro', description: 'Pelagem áspera e densa com sobrancelhas e barba características.', icon: '⚡' },
];

const SIZES: TeckelType[] = [
  { id: 1, title: 'Standard', description: 'Peso: 7–14 kg · Peito: > 35 cm', icon: '🐕' },
  { id: 2, title: 'Nain (Miniatura)', description: 'Peso: 4–5 kg · Peito: 30–35 cm', icon: '🐶' },
  { id: 3, title: 'Kaninchen', description: 'Peso: 3–4 kg · Peito: < 30 cm (o mais pequeno)', icon: '🐾' },
];

const COLORS = ['Fauve (Fulvo)', 'Preto e Castanho', 'Chocolate', 'Bringé', 'Vermelho', 'Creme', 'Arlequim'];

const TeckelTypes: React.FC = () => {
  return (
    <section id="types" className="teckel-types">
      <div className="container">
        <Reveal>
          <h2 className="section-title">Tipos de Teckels</h2>
          <p className="section-subtitle">
            Há um Teckel para cada estilo de vida — descobre as variedades de pelagem e tamanho.
          </p>
        </Reveal>

        <div className="types-section">
          <Reveal>
            <h3>Tipos de Pelagem</h3>
          </Reveal>
          <div className="types-grid">
            {COAT_TYPES.map((type, i) => (
              <Reveal key={type.id} className="type-card" delay={i * 0.1} as="article">
                <div className="type-icon">{type.icon}</div>
                <h4>{type.title}</h4>
                <p>{type.description}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="types-section">
          <Reveal>
            <h3>Tamanhos</h3>
          </Reveal>
          <div className="types-grid">
            {SIZES.map((size, i) => (
              <Reveal key={size.id} className="type-card" delay={i * 0.1} as="article">
                <div className="type-icon">{size.icon}</div>
                <h4>{size.title}</h4>
                <p>{size.description}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="color-info">
          <h3>Cores Mais Comuns</h3>
          <div className="color-tags">
            {COLORS.map((color) => (
              <span className="color-tag" key={color}>{color}</span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default TeckelTypes;
