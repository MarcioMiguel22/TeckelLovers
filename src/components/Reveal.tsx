import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Atraso da animação em segundos (efeito cascata). */
  delay?: number;
  /** Elemento HTML a renderizar (por omissão, div). */
  as?: 'div' | 'section' | 'li' | 'article';
}

/**
 * Envolve conteúdo e fá-lo aparecer suavemente quando entra na viewport.
 */
const Reveal: React.FC<RevealProps> = ({ children, className = '', delay = 0, as = 'div' }) => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  const Tag = as as React.ElementType;

  return (
    <Tag
      ref={ref}
      className={`reveal ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
