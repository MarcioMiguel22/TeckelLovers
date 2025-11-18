import React from 'react';
import './Gallery.css';

interface GalleryItem {
  id: number;
  title: string;
  imageUrl: string;
}

const Gallery: React.FC = () => {
  const galleryItems: GalleryItem[] = [
    {
      id: 1,
      title: 'Teckel Pelo Curto (Ras) - Fauve',
      imageUrl: 'https://elevageduchemindelespoir.com/wp-content/uploads/2024/03/147_chesp_sh1_rac24.jpeg'
    },
    {
      id: 2,
      title: 'Teckel Pelo Longo - Chocolate',
      imageUrl: 'https://elevageduchemindelespoir.com/wp-content/uploads/2025/03/IMG_1734-scaled.jpeg'
    },
    {
      id: 3,
      title: 'Teckel Pelo Duro - Bringé',
      imageUrl: 'https://as1.ftcdn.net/v2/jpg/02/00/12/00/1000_F_200120023_2dJiB56OVMdP4934TtcWlHQXhhFWjQLb.jpg'
    },
    {
      id: 4,
      title: 'Teckel Standard - Pelo Curto Vermelho',
      imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Dachshund_brown_puppy.jpg/1200px-Dachshund_brown_puppy.jpg'
    }
  ];

  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <h2>Galeria de Teckels</h2>
        <div className="gallery-grid">
          {galleryItems.map((item) => (
            <div key={item.id} className="gallery-item">
              <div className="image-wrapper">
                <img src={item.imageUrl} alt={item.title} loading="lazy" />
              </div>
              <p>{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
