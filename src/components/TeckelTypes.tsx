import React from 'react';
import './TeckelTypes.css';

interface TeckelType {
  id: number;
  title: string;
  description: string;
  icon: string;
}

const TeckelTypes: React.FC = () => {
  const coatTypes: TeckelType[] = [
    {
      id: 1,
      title: 'Pelo Curto (Ras)',
      description: 'Pelagem lisa, brilhante e densa. O tipo mais comum e fácil de cuidar.',
      icon: '✨'
    },
    {
      id: 2,
      title: 'Pelo Longo',
      description: 'Pelagem macia e sedosa, mais longa nas orelhas, peito e cauda.',
      icon: '🌟'
    },
    {
      id: 3,
      title: 'Pelo Duro',
      description: 'Pelagem áspera e densa com sobrancelhas e barba características.',
      icon: '⚡'
    }
  ];

  const sizes: TeckelType[] = [
    {
      id: 1,
      title: 'Standard',
      description: 'Peso: 7-14 kg | Peito: > 35 cm',
      icon: '🐕'
    },
    {
      id: 2,
      title: 'Nain (Miniatura)',
      description: 'Peso: 4-5 kg | Peito: 30-35 cm',
      icon: '🐶'
    },
    {
      id: 3,
      title: 'Kaninchen',
      description: 'Peso: 3-4 kg | Peito: < 30 cm (o mais pequeno)',
      icon: '🐾'
    }
  ];

  return (
    <section className="teckel-types">
      <div className="container">
        <h2>Tipos de Teckels</h2>

        <div className="types-section">
          <h3>Tipos de Pelagem</h3>
          <div className="types-grid">
            {coatTypes.map((type) => (
              <div key={type.id} className="type-card">
                <div className="type-icon">{type.icon}</div>
                <h4>{type.title}</h4>
                <p>{type.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="types-section">
          <h3>Tamanhos</h3>
          <div className="types-grid">
            {sizes.map((size) => (
              <div key={size.id} className="type-card">
                <div className="type-icon">{size.icon}</div>
                <h4>{size.title}</h4>
                <p>{size.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="color-info">
          <h3>Cores Mais Comuns</h3>
          <div className="color-tags">
            <span className="color-tag">Fauve (Fulvo)</span>
            <span className="color-tag">Preto e Castanho</span>
            <span className="color-tag">Chocolate</span>
            <span className="color-tag">Bringé</span>
            <span className="color-tag">Vermelho</span>
            <span className="color-tag">Creme</span>
            <span className="color-tag">Arlequim</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeckelTypes;
