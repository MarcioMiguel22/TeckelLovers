# TeckelLovers 🐕

Website dedicado aos amantes de Teckels (Dachshunds), criado com React, TypeScript e Vite.

## Tecnologias Utilizadas

- **React 18** - Biblioteca JavaScript para interfaces
- **TypeScript** - Superset do JavaScript com tipagem estática
- **Vite** - Build tool rápido e moderno
- **CSS3** - Estilização com animações e transições

## Estrutura do Projeto

```
TeckelLovers/
├── src/
│   ├── components/
│   │   ├── Header.tsx/css      # Navegação principal
│   │   ├── Hero.tsx/css        # Seção hero
│   │   ├── About.tsx/css       # Sobre os Teckels
│   │   ├── Gallery.tsx/css     # Galeria de imagens
│   │   ├── Contact.tsx/css     # Formulário de contacto
│   │   └── Footer.tsx/css      # Rodapé
│   ├── App.tsx                 # Componente principal
│   ├── App.css                 # Estilos globais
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
- ✅ Navegação suave entre seções
- ✅ Animações CSS
- ✅ Formulário de contacto interativo
- ✅ Galeria de diferentes tipos de Teckels
- ✅ Interface moderna e atraente

## Seções

1. **Hero** - Introdução com chamada à ação
2. **Sobre** - Informações sobre a raça Teckel
3. **Galeria** - Diferentes tipos de Teckels
4. **Contacto** - Formulário para partilhar histórias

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
