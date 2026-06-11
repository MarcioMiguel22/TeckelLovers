# TeckelLovers 🐕

Website dedicado aos amantes de Teckels (Dachshunds), criado com React, TypeScript e Vite.

## Tecnologias Utilizadas

- **React 19** - Biblioteca JavaScript para interfaces
- **TypeScript** - Superset do JavaScript com tipagem estática
- **Vite** - Build tool rápido e moderno
- **CSS3** - Tokens de design (CSS variables), animações e transições

## Estrutura do Projeto

```
TeckelLovers/
├── src/
│   ├── components/
│   │   ├── Header.tsx/css      # Navegação fixa, sticky e com secção ativa
│   │   ├── Hero.tsx/css        # Secção principal com imagem e CTAs
│   │   ├── About.tsx/css       # Sobre os Teckels + faixa de estatísticas
│   │   ├── TeckelTypes.tsx/css # Tipos de pelagem, tamanhos e cores
│   │   ├── Gallery.tsx/css     # Galeria com lightbox
│   │   ├── Faq.tsx/css         # Perguntas frequentes (acordeão)
│   │   ├── Contact.tsx/css     # Formulário de contacto
│   │   ├── Footer.tsx/css      # Rodapé com ligações e redes sociais
│   │   ├── BackToTop.tsx/css   # Botão flutuante "voltar ao topo"
│   │   └── Reveal.tsx          # Animação de revelação ao fazer scroll
│   ├── hooks/
│   │   └── useScrollReveal.ts  # Hook com IntersectionObserver
│   ├── App.tsx                 # Componente principal
│   ├── App.css                 # Estilos da app
│   ├── index.css               # Tokens de design e estilos globais
│   └── main.tsx                # Ponto de entrada
├── index.html
├── package.json
└── vite.config.ts
```

## Como Executar

### Instalação

```bash
cd /root/MarcioMiguel22/Sites/TeckelLovers
npm install
```

### Desenvolvimento

```bash
npm run dev
```

O site estará disponível em `http://localhost:5173`

### Build para Produção

```bash
npm run build
```

### Preview da Build

```bash
npm run preview
```

## Funcionalidades

- ✅ Design responsivo para mobile e desktop
- ✅ Sistema de design com tokens (CSS variables) e tipografia Google Fonts
- ✅ Cabeçalho fixo que se torna sólido ao fazer scroll + destaque da secção ativa
- ✅ Animações de revelação ao fazer scroll (IntersectionObserver)
- ✅ Galeria com lightbox (clica para ampliar, fecha com Esc)
- ✅ Secção de Perguntas Frequentes em acordeão
- ✅ Formulário de contacto com confirmação inline
- ✅ Botão flutuante "voltar ao topo"
- ✅ Acessibilidade: foco visível, `aria-*` e suporte a `prefers-reduced-motion`
- ✅ SEO: meta tags, Open Graph e favicon

## Seções

1. **Hero** - Introdução com imagem de fundo e chamadas à ação
2. **Sobre** - Informações sobre a raça Teckel + estatísticas
3. **Tipos** - Pelagem, tamanhos e cores
4. **Galeria** - Fotos com lightbox
5. **FAQ** - Perguntas frequentes
6. **Contacto** - Formulário para partilhar histórias

## Personalização

Para personalizar o conteúdo, edite os componentes em `src/components/`.

As cores principais podem ser alteradas nos arquivos CSS:
- Índigo: `#6366f1`
- Rosa: `#ec4899`
- Roxo: `#8b5cf6`
- Lavanda: `#faf5ff`

## Deploy no Netlify

### Opção 1: Deploy via CLI

1. Instale o Netlify CLI globalmente:
```bash
npm install -g netlify-cli
```

2. Faça login no Netlify:
```bash
netlify login
```

3. Inicialize e faça deploy:
```bash
netlify init
# Siga as instruções no terminal
# Build command: npm run build
# Publish directory: dist
```

4. Deploy para produção:
```bash
netlify deploy --prod
```

### Opção 2: Deploy via Interface Web

1. Acesse [netlify.com](https://www.netlify.com) e faça login
2. Clique em "Add new site" > "Deploy manually"
3. Arraste a pasta `dist` para o Netlify
4. O site será publicado automaticamente!

### Opção 3: Deploy via Git (Recomendado)

1. Crie um repositório Git:
```bash
git init
git add .
git commit -m "Initial commit - TeckelLovers"
```

2. Envie para GitHub/GitLab/Bitbucket

3. No Netlify:
   - Clique em "Add new site" > "Import an existing project"
   - Conecte seu repositório
   - Configure:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Clique em "Deploy site"

O ficheiro `netlify.toml` já está configurado com todas as definições necessárias!

---

Feito com ❤️ para a sua filha
