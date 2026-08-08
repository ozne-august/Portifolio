import type { Project } from "../types";

export const projects: Project[] = [
  {
    slug: "orques",
    index: "001",
    title: "Orques",
    tagline: "Do Figma ao produto: landing page, componentes e integração.",
    description:
      "Implementação da landing page da Orques a partir do design no Figma, com foco em componentes reutilizáveis, manutenção futura e atuação próxima entre front-end e back-end.",
    category: "SaaS / Produto Web",
    status: "completed",
    featured: true,
    role: [
      "Arquitetura de front-end",
      "Implementação de UI",
      "Figma → código",
      "Componentes reutilizáveis",
      "Implementação responsiva",
      "Correção de bugs front-end",
      "Correção de bugs back-end",
      "Integração com API",
      "API de Nota Fiscal",
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "APIs"],
    links: {
      demo: "https://orques.com.br",
    },
    images: [
      {
        src: "/images/OGOrques.png",
        alt: "Preview da landing page da Orques",
        aspect: "16/9",
      },
    ],
    sections: [
      {
        id: "contexto",
        title: "Contexto",
        body: [
          "A Orques é um produto web (orques.com.br) com identidade e interface já definidas em Figma. O material disponível incluía o design completo em desktop e mobile, além do manual da aplicação.",
          "Meu ponto de entrada foi a camada de interface: transformar esse material em uma implementação real, consistente e sustentável.",
        ],
      },
      {
        id: "desafio",
        title: "O desafio",
        body: [
          "Traduzir um design detalhado em código sem perder fidelidade, e ao mesmo tempo evitar a armadilha comum de reproduzir tela por tela — o que gera duplicação e trava qualquer evolução futura.",
          "O desafio real não era “fazer a página ficar igual”, era extrair o sistema por trás do design.",
        ],
      },
      {
        id: "papel",
        title: "Meu papel",
        body: [
          "Fui responsável pela implementação da landing page e pela interpretação do Figma, além de atuar em correções tanto no front-end quanto no back-end e no trabalho com a API de Nota Fiscal.",
        ],
        bullets: [
          "Interpretação do Figma e extração de padrões",
          "Implementação da landing page",
          "Criação de componentes reutilizáveis",
          "Arquitetura de front-end e responsividade",
          "Correção de bugs de front-end e back-end",
          "Integração e trabalho com a API de Nota Fiscal",
        ],
      },
      {
        id: "interface",
        title: "Da interface ao código",
        body: [
          "Antes de escrever componentes, mapeei o que se repetia no design: espaçamentos, escalas tipográficas, variações de botão, blocos de seção e comportamento responsivo entre as versões desktop e mobile.",
          "A partir disso, a landing page foi construída como composição de peças reutilizáveis, e não como um bloco único de marcação.",
        ],
      },
      {
        id: "decisoes",
        title: "Decisões técnicas",
        body: [
          "Next.js e React para a estrutura da aplicação, com Tailwind CSS para manter a estilização próxima do componente e coerente com o design.",
          "A regra que guiou as decisões foi simples: se um elemento aparece mais de uma vez com pequenas variações, ele vira componente com props — não uma cópia.",
        ],
        bullets: [
          "Componentes com variações previsíveis em vez de duplicação",
          "Responsividade construída a partir do mobile",
          "Estilização consistente com os tokens do design",
        ],
      },
      {
        id: "desafios",
        title: "Desafios",
        body: [
          "O trabalho não ficou restrito ao front-end. Parte dos problemas encontrados durante a implementação tinha origem no back-end ou no contrato da API, o que exigiu investigar e corrigir dos dois lados.",
          "A integração com a API de Nota Fiscal foi o ponto que mais exigiu atenção a detalhes de dados e comportamento da interface diante de respostas diferentes.",
        ],
      },
      {
        id: "resultado",
        title: "Resultado",
        body: [
          "A landing page foi entregue fiel ao design e estruturada sobre componentes reutilizáveis, o que simplifica manutenção e alterações futuras.",
          "A atuação entre front-end e back-end reduziu o vai-e-vem para resolver bugs de integração.",
        ],
        bullets: [
          "Implementação fiel ao design original",
          "Base de componentes reutilizável",
          "Manutenção simplificada",
          "Integração front/back resolvida de ponta a ponta",
        ],
      },
      {
        id: "aprendizados",
        title: "Aprendizados",
        body: [
          "Ler um Figma é uma atividade de design tanto quanto de engenharia: o valor está em identificar o sistema, não em copiar pixels.",
          "E quando o front-end entende o back-end, o produto inteiro anda mais rápido.",
        ],
      },
    ],
  },
  {
    slug: "evre",
    index: "002",
    title: "Evre Website",
    tagline: "Plataforma web estruturada de ponta a ponta.",
    description:
      "Desenvolvimento e estruturação da plataforma web, com integração entre front-end e back-end, responsividade e compatibilidade entre dispositivos.",
    category: "Website / Plataforma Web",
    status: "completed",
    featured: false,
    role: ["Desenvolvimento web", "Integração front/back", "Responsividade"],
    technologies: ["React", "APIs", "CSS"],
    images: [
      {
        src: "/images/EvrePH.png",
        alt: "Preview da plataforma web da Evre",
        aspect: "16/9",
      },
    ],
    sections: [
      {
        id: "contexto",
        title: "Contexto",
        body: [
          "Desenvolvimento e estruturação da plataforma web da Evre, com atenção à organização das páginas e ao comportamento da interface em diferentes dispositivos.",
        ],
      },
      {
        id: "papel",
        title: "Meu papel",
        body: [
          "Atuei no desenvolvimento da plataforma e na integração entre a camada visual e os serviços.",
        ],
        bullets: [
          "Desenvolvimento e estruturação da plataforma web",
          "Integração front-end / back-end",
          "Responsividade",
          "Compatibilidade entre dispositivos",
        ],
      },
    ],
  },
];
