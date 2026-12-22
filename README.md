<div align="center">

<p>
<a href="https://www.santt.dev/"><picture>
<source media="(prefers-reduced-motion: reduce)" srcset="docs/inicio.webp">
<img src="docs/demo.webp" width="100%" alt="Passeio pelo portfólio: o nome é digitado, o papel vinho rasga e revela o retrato, e os projetos aparecem em uma pilha de folhas">
</picture></a>
</p>

# Portfólio de Isaac Santana Muniz

**Papel rasgado, seda vinho e um retrato em preto e branco.<br>Por trás, um fluxo seguro para pedir o currículo.**

[**santt.dev**](https://www.santt.dev/) &nbsp;|&nbsp; [Vídeo (18 s)](https://cdn.jsdelivr.net/gh/okisantt/portfolio@main/docs/demo.mp4) &nbsp;|&nbsp; [Telas](#telas) &nbsp;|&nbsp; [Fluxo de segurança](#fluxo-de-segurança) &nbsp;|&nbsp; [In English](#in-english)

![Next.js 16](https://img.shields.io/badge/Next.js_16-000?logo=nextdotjs) ![React 19](https://img.shields.io/badge/React_19-20232a?logo=react) ![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0b1120?logo=tailwindcss) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169e1?logo=postgresql&logoColor=white)

</div>

## Telas

<table>
<tr>
<td width="50%" valign="top"><img src="docs/inicio.webp" alt="Capa com papel vinho rasgado e retrato em preto e branco"><br><sub><b>Capa.</b> O contorno do rasgo é calculado em código, com semente fixa.</sub></td>
<td width="50%" valign="top"><img src="docs/projetos.webp" alt="Pilha de projetos em perspectiva"><br><sub><b>Projetos.</b> A folha sob o cursor se levanta.</sub></td>
</tr>
<tr>
<td valign="top"><img src="docs/ciberseguranca.webp" alt="Página numerada sobre cibersegurança"><br><sub><b>Páginas numeradas.</b> Leitura em sequência.</sub></td>
<td valign="top"><img src="docs/hobbies.webp" alt="Página interativa de hobbies"><br><sub><b>Hobbies.</b> Um palco que reage ao mouse.</sub></td>
</tr>
</table>

<div align="center">
<img src="docs/celular-inicio.webp" width="260" alt="Capa no celular"> &nbsp; <img src="docs/celular-projetos.webp" width="260" alt="Projetos no celular">
</div>

## Estrutura

- `/` — capa com animação de entrada e o menu das seções
- `/biografia`, `/experiencia-tecnologia`, `/experiencia-operacional`,
  `/ciberseguranca` — páginas numeradas de leitura
- `/projetos` e `/projetos/[slug]` — pilha de projetos e a página de cada um
- `/curriculo` — solicitação de acesso ao currículo

Os textos ficam em `lib/content.ts` e os projetos em `lib/projects.ts`.

## Stack

- Next.js 16 (App Router), React 19 e TypeScript
- Tailwind CSS e animações em CSS, respeitando `prefers-reduced-motion`
- PostgreSQL para solicitações, rate limiting e auditoria
- Supabase Storage em bucket privado para o PDF
- Resend para códigos e notificações por e-mail
- Cloudflare Turnstile contra automações

## Desenvolvimento local

Requer Node.js 20.9 ou superior.

```bash
npm install
copy .env.example .env.local
npm run dev
```

Sem variáveis de back-end, a home funciona normalmente. Em desenvolvimento, o
Turnstile pode ficar sem configuração, mas os endpoints de currículo ainda
exigem banco e e-mail. Em produção, a ausência das chaves do Turnstile bloqueia
o formulário de maneira segura.

## Configurar o acesso privado ao currículo

1. Crie um projeto no Supabase e execute `db/migrations/001_resume_access.sql`
   no SQL Editor.
2. Crie um bucket **privado** (não público), por exemplo `private-resume`.
3. Envie manualmente o PDF para esse bucket. Não coloque o documento em
   `public/`, no repositório ou no bundle.
4. Crie uma chave do Cloudflare Turnstile para o domínio.
5. Verifique o domínio remetente no Resend.
6. Copie `.env.example` para `.env.local` e preencha todos os valores.
7. Gere quatro segredos independentes com pelo menos 32 bytes aleatórios para
   `OTP_SECRET`, `ACCESS_TOKEN_SECRET`, `RATE_LIMIT_SECRET` e `SESSION_SECRET`.
8. Gere o hash da senha administrativa:

```bash
npm run security:hash-password -- "uma-senha-longa-e-unica"
```

Use a saída em `ADMIN_PASSWORD_HASH`. A senha em texto puro nunca deve ser salva
em arquivo de ambiente, banco ou repositório.

## Fluxo de segurança

1. O visitante envia nome, sobrenome, e-mail, consentimento e desafio Turnstile.
2. O servidor valida, limita solicitações por IP/e-mail e envia OTP de seis
   dígitos, válido por 10 minutos e até cinco tentativas.
3. A confirmação muda o pedido apenas para `pending_approval`.
4. A área `/admin/solicitacoes` exige senha com scrypt e sessão assinada em
   cookie `HttpOnly`, `SameSite=Strict` e `Secure` em produção.
5. A aprovação emite token aleatório armazenado somente como HMAC, com validade
   de 24 horas e três usos. O link aponta para este site, nunca para o storage.
6. O endpoint autorizado busca o PDF com credencial server-side e faz streaming
   com `Cache-Control: no-store`.
7. O administrador pode recusar ou excluir cada pedido. A rota de retenção
   remove automaticamente dados vencidos após 90 dias.

Para automatizar a retenção, agende `POST /api/cron/retention` diariamente com:

```text
Authorization: Bearer <CRON_SECRET>
```

## Custos e limitações

O fluxo pode começar nos planos gratuitos: Supabase (500 MB de banco e 1 GB de
storage), Resend (3.000 e-mails/mês, até 100/dia) e Turnstile. Projetos gratuitos
do Supabase podem pausar após uma semana sem atividade. O Resend exige domínio
verificado para entrega em produção. O código não provisiona essas contas nem
faz upload do PDF, pois ambos exigem credenciais do proprietário.

## Verificação

```bash
npm run lint
npm run typecheck
npm run build
npm audit --omit=dev
```

## In English

My personal site, built with Next.js 16, React 19 and Tailwind CSS. The torn-paper edge is generated in code from a fixed seed, and every animation respects `prefers-reduced-motion`. The résumé is never exposed: visitors confirm their e-mail with a one-time code, I approve the request, and a private link valid for 24 hours streams the file from a private bucket.
