import React, { useCallback, useEffect, useState } from 'react';
import Reveal from './Reveal';
import './Gallery.css';

interface GalleryItem {
  id: number;
  title: string;
  imageUrl: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  { id: 1, title: 'Teckel Pelo Curto (Ras) — Fauve', imageUrl: 'https://elevageduchemindelespoir.com/wp-content/uploads/2024/03/147_chesp_sh1_rac24.jpeg' },
  { id: 2, title: 'Teckel Pelo Longo — Chocolate', imageUrl: 'https://elevageduchemindelespoir.com/wp-content/uploads/2025/03/IMG_1734-scaled.jpeg' },
  { id: 3, title: 'Teckel Pelo Duro — Bringé', imageUrl: 'https://as1.ftcdn.net/v2/jpg/02/00/12/00/1000_F_200120023_2dJiB56OVMdP4934TtcWlHQXhhFWjQLb.jpg' },
  { id: 4, title: 'Teckel Standard — Pelo Curto Vermelho', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Dachshund_brown_puppy.jpg/1200px-Dachshund_brown_puppy.jpg' },
  { id: 5, title: 'Teckel a passear no parque', imageUrl: 'https://images.unsplash.com/photo-1612536057832-2ff7ead58194?auto=format&fit=crop&w=800&q=80' },
  { id: 6, title: 'Cachorro Teckel curioso', imageUrl: 'https://images.unsplash.com/photo-1518155317743-a8ff43ea6a5f?auto=format&fit=crop&w=800&q=80' },
];

const Gallery: React.FC = () => {
  const [active, setActive] = useState<GalleryItem | null>(null);

  const close = useCallback(() => setActive(null), []);

  // Fecha o lightbox com a tecla Escape e bloqueia o scroll de fundo.
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [active, close]);

  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <Reveal>
          <h2 className="section-title">Galeria de Teckels</h2>
          <p className="section-subtitle">Clica numa foto para a veres em grande.</p>
        </Reveal>

        <div className="gallery-grid">
          {GALLERY_ITEMS.map((item, i) => (
            <Reveal key={item.id} delay={(i % 3) * 0.1}>
              <button
                className="gallery-item"
                onClick={() => setActive(item)}
                aria-label={`Ver ${item.title}`}
              >
                <div className="image-wrapper">
                  <img src={item.imageUrl} alt={item.title} loading="lazy" />
                  <span className="gallery-zoom" aria-hidden="true">🔍</span>
                </div>
                <p>{item.title}</p>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {active && (
        <div className="lightbox" onClick={close} role="dialog" aria-modal="true" aria-label={active.title}>
          <button className="lightbox-close" onClick={close} aria-label="Fechar">×</button>
          <figure className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img src={active.imageUrl} alt={active.title} />
            <figcaption>{active.title}</figcaption>
          </figure>
        </div>
      )}
    </section>
  );
};

export default Gallery;
