import type { Section } from "@/lib/content";

export type Project = {
  slug: string;
  name: string;
  category: string;
  status: string;
  summary: string;
  stack: readonly string[];
  /** Screenshot used on the stack and at the top of the project page. */
  cover?: { src: string; alt: string };
  gallery?: readonly { src: string; alt: string; label: string }[];
  links: readonly { href: string; label: string }[];
  sections: readonly Section[];
};

export const PROJECTS: readonly Project[] = [
  {
    slug: "portfolio",
    name: "Portfólio",
    category: "Site pessoal",
    status: "No ar em santt.dev",
    summary:
      "Portfólio autoral com layout minimalista e navegação fluida, criado para reunir experiências, projetos, competências e contato em um único lugar.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    cover: {
      src: "/projects/portfolio-capa.webp",
      alt: "Capa do portfólio: papel vinho rasgado revelando o retrato de Isaac",
    },
    gallery: [
      {
        src: "/projects/portfolio-projetos.webp",
        alt: "Página de projetos com as folhas empilhadas em perspectiva",
        label: "Projetos",
      },
      {
        src: "/projects/portfolio-ciberseguranca.webp",
        alt: "Página numerada sobre cibersegurança",
        label: "Páginas numeradas",
      },
      {
        src: "/projects/portfolio-hobbies.webp",
        alt: "Palco interativo de hobbies",
        label: "Hobbies",
      },
    ],
    links: [
      { href: "https://santt.dev", label: "Visitar o site" },
      { href: "https://github.com/okisantt/portfolio", label: "Ver o código" },
      { href: "https://cdn.jsdelivr.net/gh/okisantt/portfolio@main/docs/demo.mp4", label: "Ver o vídeo" },
    ],
    sections: [
      {
        title: "Contexto",
        kicker: "Por que existe",
        paragraphs: [
          "Eu precisava de um lugar só para a minha apresentação profissional: experiências, projetos, competências e contato, com leitura rápida no computador e no celular.",
          "O site também funciona como vitrine viva das minhas evoluções e entregas.",
        ],
      },
      {
        title: "Solução",
        kicker: "O que foi construído",
        paragraphs: [
          "Uma capa em papel rasgado com animação de entrada, um menu que abre cada seção em página própria e páginas numeradas para leitura em sequência, com foco em performance, tipografia e consistência visual.",
          "O currículo não fica exposto: o visitante solicita acesso, confirma o e-mail com um código e aguarda aprovação manual antes de receber um link temporário.",
        ],
      },
      {
        title: "Tecnologias",
        kicker: "Como foi feito",
        list: [
          "Next.js (App Router), React e TypeScript",
          "Tailwind CSS e animações em CSS, respeitando quem prefere menos movimento",
          "PostgreSQL para solicitações, limite de tentativas e auditoria",
          "Armazenamento privado para o documento e envio de e-mails transacionais",
        ],
      },
    ],
  },
  {
    slug: "epi-sentinel",
    name: "EPI Sentinel",
    category: "Sistema operacional",
    status: "Código aberto",
    summary:
      "Sistema para controle de equipamentos de proteção individual: estoque, validade, entregas, inspeções e uma trilha de auditoria que acusa qualquer alteração.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "SQLite"],
    cover: {
      src: "/projects/epi-sentinel-painel.webp",
      alt: "Dashboard do EPI Sentinel com indicadores, alertas e entregas por mês",
    },
    gallery: [
      {
        src: "/projects/epi-sentinel-bloqueio.webp",
        alt: "Formulário de entrega recusando um protetor facial com certificado vencido",
        label: "Entrega bloqueada",
      },
      {
        src: "/projects/epi-sentinel-ficha.webp",
        alt: "Ficha de controle de EPI de um colaborador, pronta para impressão",
        label: "Ficha NR-6",
      },
      {
        src: "/projects/epi-sentinel-auditoria.webp",
        alt: "Trilha de auditoria com o aviso de trilha íntegra",
        label: "Auditoria",
      },
    ],
    links: [
      { href: "https://github.com/okisantt/epi-sentinel", label: "Ver o código" },
      { href: "https://cdn.jsdelivr.net/gh/okisantt/epi-sentinel@main/docs/demo.mp4", label: "Ver o vídeo" },
    ],
    sections: [
      {
        title: "O problema",
        kicker: "Contexto",
        paragraphs: [
          "Em muitos ambientes o controle de EPIs ainda é manual. Fica difícil saber o que foi entregue, o que está vencendo e o que precisa de reposição, e mais difícil ainda comprovar isso em uma auditoria.",
        ],
      },
      {
        title: "Solução",
        kicker: "O que faz",
        list: [
          "Barra a entrega de EPI com certificado vencido ou sem estoque",
          "Avisa certificado vencendo, troca atrasada e estoque abaixo do mínimo",
          "Ficha de fornecimento da NR-6 por colaborador, pronta para imprimir e assinar",
          "Inspeções com pendências que só fecham com a correção descrita",
          "Trilha de auditoria selada, com um botão que aponta o primeiro registro alterado",
          "Perfis de administrador, técnico e auditor, este só com leitura",
        ],
      },
      {
        title: "Tecnologias",
        kicker: "Como foi feito",
        list: [
          "Next.js, React, TypeScript e Tailwind CSS",
          "SQLite embutido no Node.js, sem serviço de banco para manter",
          "Auditoria em cadeia com HMAC-SHA256 e senhas com scrypt",
          "Login com limite de tentativas por e-mail e por endereço",
          "33 testes automatizados, que rodam a cada envio de código",
        ],
      },
    ],
  },
  {
    slug: "painel-hacking",
    name: "Painel Hacking",
    category: "Cibersegurança",
    status: "Código aberto",
    summary:
      "Roteiro interativo de aprendizado em hacking ético e cibersegurança, que organiza uma lista curada de 1.345 recursos em uma trilha de sete etapas.",
    stack: ["Next.js", "React", "TypeScript"],
    cover: {
      src: "/projects/painel-hacking-painel.webp",
      alt: "Página inicial do Painel Hacking com os números do guia e o próximo recurso",
    },
    gallery: [
      {
        src: "/projects/painel-hacking-trilha.webp",
        alt: "Trilha com sete etapas e barras de progresso",
        label: "Trilha",
      },
      {
        src: "/projects/painel-hacking-etapa.webp",
        alt: "Recursos da etapa de fundamentos, com itens salvos e feitos",
        label: "Etapa",
      },
      {
        src: "/projects/painel-hacking-biblioteca.webp",
        alt: "Biblioteca filtrada por nmap, com os filtros abertos",
        label: "Busca",
      },
    ],
    links: [
      { href: "https://github.com/okisantt/Painel-Hacking", label: "Ver o código" },
      { href: "https://cdn.jsdelivr.net/gh/okisantt/Painel-Hacking@main/docs/demo.mp4", label: "Ver o vídeo" },
    ],
    sections: [
      {
        title: "Contexto",
        kicker: "Por que existe",
        paragraphs: [
          "Material bom de cibersegurança não falta, mas costuma estar espalhado em listas longas. Eu queria estudar seguindo uma ordem, sem perder de vista o que já tinha visto.",
        ],
      },
      {
        title: "Solução",
        kicker: "O que faz",
        list: [
          "Trilha em sete etapas, de fundamentos a carreira, com o progresso de cada uma",
          "Biblioteca com busca que ignora acentos e filtros por etapa, seção, tipo e situação",
          "Endereço que guarda o filtro, para enviar uma busca pronta a alguém",
          "Salvos e feitos guardados no navegador, com exportação para outro computador",
          "Layout responsivo, com barra lateral no computador e navegação inferior no celular",
        ],
      },
      {
        title: "Tecnologias e créditos",
        kicker: "Como foi feito",
        paragraphs: [
          "Next.js, React e TypeScript, com scripts que processam e validam os dados dos recursos.",
          "A maior parte dos recursos vem do Guia de Cyber Security, mantido publicamente por arthurspk, a quem pertence o crédito por essa curadoria. A organização em etapas, 98 recursos complementares, os scripts e a interface são deste projeto, que tem fins educacionais.",
        ],
      },
    ],
  },
  {
    slug: "bloco-de-afazeres",
    name: "Bloco de Afazeres",
    category: "Produtividade",
    status: "Código aberto",
    summary:
      "Organizador pessoal que reúne tarefas, metas e hábitos, roda no próprio computador e guarda tudo em um arquivo, sem conta e sem nuvem.",
    stack: ["React", "Vite", "TypeScript", "Node.js", "Express", "SQLite"],
    cover: {
      src: "/projects/bloco-de-afazeres-inicio.webp",
      alt: "Página inicial do Bloco de Afazeres com o resumo do dia",
    },
    gallery: [
      {
        src: "/projects/bloco-de-afazeres-tarefas.webp",
        alt: "Lista de tarefas com prioridades e prazos",
        label: "Tarefas",
      },
      {
        src: "/projects/bloco-de-afazeres-metas.webp",
        alt: "Metas com anéis de progresso",
        label: "Metas",
      },
      {
        src: "/projects/bloco-de-afazeres-habitos.webp",
        alt: "Hábitos com sequência de dias",
        label: "Hábitos",
      },
    ],
    links: [
      { href: "https://github.com/okisantt/bloco_afazeres", label: "Ver o código" },
      { href: "https://cdn.jsdelivr.net/gh/okisantt/bloco_afazeres@main/docs/demo.mp4", label: "Ver o vídeo" },
    ],
    sections: [
      {
        title: "Contexto",
        kicker: "Por que existe",
        paragraphs: [
          "Um projeto para praticar o caminho completo de uma aplicação: da interface à API e ao banco de dados, em algo que eu mesmo usaria no dia a dia.",
        ],
      },
      {
        title: "Solução",
        kicker: "O que faz",
        list: [
          "Página inicial que junta o que vence hoje, os hábitos do dia e as metas abertas",
          "Tarefas com prioridade, prazo, busca e a opção de desfazer",
          "Metas com alvo numérico, progresso em porcentagem e data limite",
          "Hábitos diários ou semanais, com sequência automática e histórico de 28 dias",
          "Tema claro e escuro, no computador e no celular",
        ],
      },
      {
        title: "Tecnologias",
        kicker: "Como foi feito",
        list: [
          "Interface em React, Vite, TypeScript e Tailwind CSS",
          "API REST em Node.js, Express e TypeScript",
          "SQLite embutido no Node.js, com migrações que preservam os dados de quem já usava",
          "API que só responde ao próprio computador, com 17 testes automatizados",
        ],
      },
    ],
  },
];

export const getProject = (slug: string) => PROJECTS.find((project) => project.slug === slug);

export function nextProject(slug: string) {
  const index = PROJECTS.findIndex((project) => project.slug === slug);
  return PROJECTS[(index + 1) % PROJECTS.length];
}
