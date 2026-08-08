
# Ozne — Portfólio

> Full-stack Developer · UX/UI Designer

Este repositório contém o meu portfólio pessoal, construído como uma experiência moderna, limpa e responsiva para apresentar meus projetos, trajetória e forma de trabalho. A ideia foi criar uma página que transmitisse profissionalismo, personalidade e uma estética refinada, sem perder performance e facilidade de manutenção.

## Sobre o projeto

O portfólio foi pensado como uma landing page profissional com foco em:

- apresentar minha identidade e abordagem como desenvolvedor
- destacar projetos e experiências relevantes
- oferecer uma navegação simples e fluida
- manter uma visualização agradável em desktop e mobile
- facilitar futuras atualizações de conteúdo

## Como foi feito

A estrutura foi construída com uma abordagem modular e escalável, separando cada parte do site em componentes e features bem organizadas.

### Stack principal

- React 19
- TypeScript
- Vite
- TanStack Start
- Tailwind CSS
- shadcn/ui
- React Hook Form + Zod
- i18next para internacionalização

### Arquitetura e decisões de desenvolvimento

- O projeto foi organizado em features, o que deixa a estrutura mais fácil de evoluir.
- Componentes reutilizáveis foram criados para manter consistência visual e reduzir duplicação.
- A interface foi pensada para ser minimalista, mas com personalidade forte.
- O conteúdo foi separado de maneira limpa para facilitar manutenção e futuras alterações.
- A aplicação foi preparada para deploy em GitHub Pages com automação via GitHub Actions.

## Estrutura do projeto

```text
src/
  app/              # providers e configuração geral
  components/       # layout, UI e elementos compartilhados
  features/         # seções do portfólio (home, projetos, experiência, contato)
  lib/              # constantes, utilitários e configuração global
  routes/           # páginas e rotas da aplicação
```

## Como rodar localmente

Pré-requisitos:

- Node.js 22+
- npm

```bash
git clone https://github.com/ozne-august/Portifolio.git
cd Portifolio
npm install
npm run dev
```

A aplicação ficará disponível em http://localhost:3000.

## Build e deploy

O projeto pode ser construído com:

```bash
npm run build
```

O deploy é feito automaticamente pela pipeline configurada em `.github/workflows/deploy.yml` para GitHub Pages.

## Destaques do portfólio

- Interface moderna e responsiva
- Design system consistente
- Experiência de navegação fluida
- Conteúdo organizado e fácil de atualizar
- Preparado para crescimento e novas seções

## Contato

Se quiser conversar sobre desenvolvimento, design ou oportunidades, entre em contato:

- Email: enzoaugusto1108@gmail.com
- GitHub: https://github.com/ozne-august
- LinkedIn: https://www.linkedin.com/in/ozne-augusto/

---

Feito com foco em performance, experiência de usuário e uma identidade visual forte.
