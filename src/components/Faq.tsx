import React, { useState } from 'react';
import Reveal from './Reveal';
import './Faq.css';

interface QA {
  question: string;
  answer: string;
}

const QUESTIONS: QA[] = [
  {
    question: 'Os Teckels dão-se bem com crianças e outros animais?',
    answer:
      'Sim! São cães afetuosos e brincalhões. Com socialização desde cedo, convivem muito bem com crianças e outros animais. Como têm uma coluna sensível, convém ensinar as crianças a pegar-lhes com cuidado.',
  },
  {
    question: 'De quanto exercício precisa um Teckel?',
    answer:
      'Dois passeios diários e algum tempo de brincadeira costumam ser suficientes. São enérgicos, mas não exigem grandes corridas. Evita saltos muito altos e escadas em excesso para proteger as costas.',
  },
  {
    question: 'Como cuidar da coluna de um Teckel?',
    answer:
      'O corpo alongado torna-os propensos a problemas de coluna (hérnias discais). Mantém um peso saudável, usa rampas em vez de saltos, segura-os sempre com apoio no peito e nas patas traseiras, e evita escadas frequentes.',
  },
  {
    question: 'Qual é a esperança média de vida?',
    answer:
      'Com bons cuidados, alimentação equilibrada e visitas regulares ao veterinário, os Teckels vivem em média entre 12 e 16 anos.',
  },
  {
    question: 'São difíceis de educar?',
    answer:
      'São inteligentes mas teimosos! Respondem muito melhor a reforço positivo (recompensas e elogios) do que a métodos rígidos. Paciência e consistência são a chave.',
  },
];

const Faq: React.FC = () => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="faq">
      <div className="container">
        <Reveal>
          <h2 className="section-title">Perguntas Frequentes</h2>
          <p className="section-subtitle">Tudo o que precisas de saber antes de adotar um Teckel.</p>
        </Reveal>

        <div className="faq-list">
          {QUESTIONS.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={i} delay={i * 0.05}>
                <div className={`faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    className="faq-question"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.question}</span>
                    <span className="faq-icon" aria-hidden="true">+</span>
                  </button>
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Faq;
