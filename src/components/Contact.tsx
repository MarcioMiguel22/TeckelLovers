import React, { useState } from 'react';
import type { FormEvent } from 'react';
import Reveal from './Reveal';
import './Contact.css';

interface FormData {
  name: string;
  email: string;
  message: string;
}

const EMPTY: FormData = { name: '', email: '', message: '' };

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>(EMPTY);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Demonstração: mostra confirmação inline em vez de um alert.
    setSent(true);
    setFormData(EMPTY);
    window.setTimeout(() => setSent(false), 6000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <Reveal>
          <h2 className="section-title">Contacto</h2>
          <p className="section-subtitle">Tens um Teckel? Partilha a tua história connosco! 🐾</p>
        </Reveal>

        <Reveal className="contact-card" delay={0.1}>
          {sent && (
            <div className="form-success" role="status">
              ✅ Obrigado pela tua mensagem! Entraremos em contacto em breve.
            </div>
          )}
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="field">
                <label htmlFor="name">Nome</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="O teu nome"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="o.teu@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="field">
              <label htmlFor="message">Mensagem</label>
              <textarea
                id="message"
                name="message"
                placeholder="A tua mensagem..."
                rows={5}
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="submit-button">
              Enviar mensagem
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
