# Portfólio de Gustavo Jacob

[Acessar o portfólio online](https://gsvjacob.github.io/portfolio/)

## Sobre o projeto

Este é meu portfólio profissional. Meu objetivo é apresentar de forma clara e visual minha trajetória como estudante de Desenvolvimento de Sistemas, minhas habilidades técnicas, minha formação e meus projetos de desenvolvimento web e aplicações.

A aplicação funciona como minha apresentação profissional, currículo online e catálogo dos projetos desenvolvidos durante meus estudos acadêmicos e pessoais.

## Como o projeto foi desenvolvido

O portfólio foi criado em etapas:

1. **Planejamento e estruturação**  
   Configuração de um projeto React com Vite e organização inicial dos componentes.

2. **Identidade visual**  
   Definição de uma direção visual escura, técnica e editorial, com elementos laranja, creme, tipografia Montserrat e composições assimétricas.

3. **Conteúdo e seções**  
   Implementação das áreas de apresentação, sobre, projetos, habilidades, formação e contato.

4. **Interações**  
   Adição de filtros de projetos, modal de detalhes, galeria preparada por dados, preview condicionado, menu móvel, retorno ao topo e animações.

5. **Revisão e publicação**  
   Ajustes responsivos, acessibilidade, metadados, favicon, assets públicos e publicação no GitHub Pages.

## Tecnologias utilizadas

- React
- JavaScript moderno
- Vite
- HTML5
- CSS3
- Oxlint
- GitHub Pages
- gh-pages

Não foi utilizado TypeScript nesta versão.

## Funcionalidades

- Navegação fixa e responsiva.
- Indicador de seção atual.
- Menu mobile adaptado.
- Hero com texto digitado em loop.
- Faixa horizontal infinita de tecnologias.
- Scroll Reveal com animação bidirecional.
- Filtros por categoria e tecnologia.
- Projetos em destaque posicionados primeiro.
- Limite inicial de projetos com prévia embaçada.
- Modal acessível com detalhes e links.
- Imagens de projetos separadas do código visual.
- Design responsivo para computadores, tablets e celulares.
- Preferência de movimento reduzido respeitada.
- Favicon, metadados e Open Graph configurados.

## Estrutura do projeto

```text
portfolio/
├── public/
│   ├── favicon/
│   └── images/
├── src/
│   ├── assets/
│   │   └── fonts/
│   ├── components/
│   │   ├── common/
│   │   ├── navigation/
│   │   └── projects/
│   ├── data/
│   │   ├── projects.js
│   │   ├── skills.js
│   │   └── education.js
│   ├── hooks/
│   ├── sections/
│   │   ├── Hero/
│   │   ├── About/
│   │   ├── Projects/
│   │   ├── Skills/
│   │   ├── Education/
│   │   └── Contact/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```

## Gerenciamento do conteúdo

Os dados apresentados no site ficam separados da interface:

- `src/data/projects.js`: projetos, categorias, tecnologias, links, imagens e estado em destaque.
- `src/data/skills.js`: tecnologias organizadas por área.
- `src/data/education.js`: formação, cursos e qualificações.

Para adicionar uma nova miniatura, coloque a imagem em `public/images/` e informe seu caminho no projeto correspondente:

```js
image: `${import.meta.env.BASE_URL}images/exemplo.png`
```

## Executar localmente

Pré-requisitos:

- Node.js
- npm

Instalação e inicialização:

```bash
npm install
npm run dev
```

## Scripts disponíveis

```bash
npm run dev
npm run build
npm run preview
npm run lint
npm run deploy
```

- `dev`: inicia o ambiente de desenvolvimento.
- `build`: gera a versão de produção em `dist/`.
- `preview`: inicia um servidor local para visualizar o build.
- `lint`: executa as verificações do Oxlint.
- `deploy`: gera o build e publica na branch `gh-pages`.

## Publicação no GitHub Pages

O projeto utiliza a seguinte configuração no Vite:

```js
base: '/portfolio/'
```

O deploy pode ser realizado por:

```bash
npm run deploy
```

O GitHub Pages deve estar configurado para publicar a branch `gh-pages`, na pasta raiz.

Após a publicação, o endereço é:

[https://gsvjacob.github.io/portfolio/](https://gsvjacob.github.io/portfolio/)

## Sobre mim

**Gustavo Jacob**

- [GitHub](https://github.com/gsvjacob)
