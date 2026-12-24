# Portfólio de Gustavo Jacob

Aplicação inicial em React e Vite para o futuro portfólio profissional.

## Executar localmente

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev`: inicia o servidor de desenvolvimento.
- `npm run build`: gera a versão de produção em `dist/`.
- `npm run preview`: serve localmente a versão de produção.
- `npm run lint`: executa as verificações configuradas pelo Oxlint.

## Publicação estática

A configuração `base: './'` permite que os recursos sejam resolvidos de forma relativa, facilitando a publicação em hospedagens estáticas como GitHub Pages.

## Estrutura de conteúdo

Os dados apresentados pelo portfólio ficam separados em `src/data/`:

- `projects.js`: projetos, tecnologias, links e propriedades de apresentação.
- `skills.js`: categorias e tecnologias.
- `education.js`: formação, cursos e qualificações.

## Revisão

- O projeto utiliza Vite, React e JavaScript.
- O tema principal é escuro e responsivo.
- A navegação suporta teclado, conteúdo principal semântico e foco visível.
- Os modais utilizam o elemento nativo `dialog`.
- Animações respeitam `prefers-reduced-motion`.
