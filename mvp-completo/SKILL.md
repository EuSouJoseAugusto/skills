---
name: mvp-completo
description: Conduz qualquer MVP (site, loja virtual, SaaS, API, painel, app web) do zero à produção em 8 etapas com portões de aprovação - 1) requisitos com estimativa de preço, segurança e questões jurídicas, 2) design do sistema, 3) API segura, 4) otimização de velocidade (skill velocidade-sistema), 5) documentação da API, 6) deploy com DNS no Cloudflare, 7) teste de carga com k6, 8) valor do sistema pronto e mensalidade de manutenção. Use sempre que alguém pedir para criar, planejar, lançar ou "colocar no ar" um sistema, MVP, protótipo funcional, e-commerce, landing page com backend, ou perguntar "por onde começo", "como lanço meu sistema", "como escalar", "como documentar a API", "como deixar o sistema mais rápido", "como configurar o domínio no Cloudflare", "como fazer teste de carga", "quanto cobrar por este sistema", "quanto vale o sistema" ou "qual mensalidade de manutenção cobrar", mesmo que a pessoa não cite as 8 etapas nem a palavra MVP.
---

# MVP de Ponta a Ponta — do requisito ao preço final

Skill para entregar um **MVP real, seguro e juridicamente prudente**, com preço calculado, em oito etapas. Foi escrita para ser usada por qualquer pessoa, em qualquer tipo de sistema. Cada etapa tem um objetivo, entradas, atividades, entregáveis, um **critério de pronto** e um **portão de aprovação**.

> Princípio central: o MVP certo é o **menor sistema que resolve o problema real com segurança**, não o que usa mais tecnologia. Se uma etapa não se aplica (por exemplo, uma landing page estática não precisa de API), registre o motivo e pule-a.

## 1. Quando usar e quando não usar

**Use** para: loja virtual, site institucional com formulário ou painel, SaaS, API para app mobile, sistema interno, marketplace, plataforma de agendamento, dashboards com login.

**Não use** (ou use só as etapas pertinentes) para: script descartável, ajuste pontual de código, protótipo visual sem dados, correção de bug isolado.

**Skill irmã:** `judicial-sistema` cobre LGPD, consumidor, Marco Civil, propriedade intelectual, pagamentos e responsabilidade do desenvolvedor. Carregue-a na Etapa 1 e revise-a antes da Etapa 6 (lançamento). Se ela não estiver instalada, siga o checklist mínimo em `references/etapa-1-requisitos.md` (seção "Jurídico mínimo") e avise o usuário.

> **"A sua fé é o limite de tudo aquilo que você pode fazer. Se você tiver fé que este projeto irá dar certo, este projeto irá dar certo!"**

**Foco padrão:** prestar um serviço com o objetivo principal de **receber por ele**, de preferência **SaaS + IA**. Nas Etapas 1 e 2, use sempre a skill **`criatividade`** para criar os requisitos e o design. Na Etapa 2, a skill **`site-premium-ux-ui`** é obrigatória em todo MVP com interface (alcance por tipo de tela em `references/etapa-2-design.md`, 2.0 item 3); se não estiver instalada, pare a etapa e avise o usuário. Na Etapa 2, **os prompts de logo, ícones, imagens, vídeos e moldes 3D são entregues ao usuário, que gera os arquivos**; Claude não os gera.

## 2. Regras de conduta (valem para as oito etapas)

1. **Entenda antes de construir.** Pergunte só o que muda a solução; não faça interrogatório. Registre suposições explicitamente.
2. **Portões de aprovação.** Ao fim de cada etapa, apresente o resumo e o que fará a seguir, e peça confirmação antes de iniciar a próxima. Aprovação de uma etapa não vale para a seguinte.
3. **Ações externas exigem confirmação específica:** criar contas, comprar domínio, publicar, alterar DNS, gerar custo, enviar tráfego de teste para servidor, apagar dados. Descreva o efeito e o custo antes.
4. **Nunca peça nem aceite senhas, tokens ou chaves no chat.** O usuário os coloca em variáveis de ambiente ou no gerenciador de segredos. Em login/2FA de painéis (Cloudflare, registrador, provedor), quem autentica é o usuário.
5. **Segurança e jurídico por padrão (*by design*), não no fim.** Cada requisito sensível recebe um controle na própria etapa em que nasce.
6. **Simplicidade.** Sem camadas, serviços ou dependências "para o futuro". Cada item do código deve rastrear até um requisito.
7. **Evidência, não promessa.** Diferencie sempre: *planejado*, *aprovado*, *implementado*, *testado*, *publicado*. Só diga "testado" se rodou o teste e viu o resultado; só diga "no ar" se abriu a URL.
8. **Preserve o que existe.** Em projeto existente, mantenha a stack e as convenções; faça mudanças cirúrgicas.
9. **Idioma:** converse no idioma do usuário; mantenha nomes técnicos, comandos e identificadores de código em inglês.
10. **Preço com conta aberta.** Requisitos sempre vêm com a estimativa de preço, e todo valor mostra suas premissas. Estimativa não é proposta nem preço de mercado garantido. Preço aprovado só muda com novo acordo.

## 3. Mapa das 8 etapas

| # | Etapa | Entregável principal | Critério de pronto | Portão |
|---|-------|----------------------|--------------------|--------|
| 1 | **Requisitos, segurança e jurídico** | `docs/01-requisitos.md` (oferta, modelo de receita e economia da unidade com `criatividade`; escopo MVP, RF/RNF, modelagem de ameaças, inventário de dados, matriz jurídica, riscos, **estimativa de preço por requisito e mensalidade prevista**) | Todo requisito tem critério de aceite e entra na estimativa de preço; toda ameaça alta tem controle; todo dado pessoal tem finalidade e base legal | Usuário aprova o escopo e a estimativa de preço |
| 2 | **Design do sistema** | `docs/02-design/` (arquitetura, fluxos, modelo de dados, **logo e ativos-chave (ícones, 3D, motions) com prompts entregues ao usuário e aprovados antes do layout**, estilo e paleta depois da logo (`site-premium-ux-ui`, que já inclui design-completo e estilos-paletas-design), `criatividade`, design system, protótipo, storyboard de motion, briefs de mídia) | Logo e ativos-chave aprovados; fluxos principais cobertos; tokens claro/escuro com contraste AA; orçamento de performance definido | Usuário aprova o design |
| 3 | **API segura** | Código da API + testes | OWASP API Top 10 mapeado e testado; testes passando; sem segredos no repositório | Usuário revisa e aprova |
| 4 | **Otimização de velocidade** | `docs/04-performance.md` (métricas antes/depois, checklist de 31 técnicas) usando a skill `velocidade-sistema` | Metas de velocidade medidas e atingidas, ou gargalos listados com plano; nenhum cache expõe dados pessoais | Usuário aprova (custos externos exigem confirmação específica) |
| 5 | **Documentação da API** | OpenAPI 3.1 + guia de uso + catálogo de erros | Spec válida (lint), exemplos reais testados, auth e limites documentados | Usuário aprova |
| 6 | **Deploy + DNS no Cloudflare** | Sistema publicado e domínio configurado | HTTPS válido, headers de segurança, WAF/rate limit ativos, rollback testado, monitoramento ligado | Confirmação explícita antes de publicar |
| 7 | **Teste de carga com k6** | Scripts k6 + relatório de capacidade | Limiares (p95, taxa de erro) atingidos ou gargalos listados com plano de correção | Confirmação explícita antes de gerar carga |
| 8 | **Valor do sistema e mensalidade** | `docs/08-valor/` (inventário do que foi entregue, estimado × real, preço final, custos mensais reais, planos de manutenção, impostos, proposta) | Todo item vendido tem status real e evidência; mensalidade cobre os custos; preço aprovado não foi alterado sem acordo | Usuário aprova os valores (enviar ao cliente exige confirmação específica) |

Detalhes de cada etapa estão nos arquivos de referência. **Leia apenas o da etapa em que está trabalhando.**

- Etapa 1 → `references/etapa-1-requisitos.md` (e `references/precificacao.md` para a estimativa de preço)
- Etapa 2 → `references/etapa-2-design.md` (e `references/media-prompts.md` se houver imagens ou vídeos gerados por IA)
- Etapa 3 → `references/etapa-3-api-segura.md`
- Etapa 4 → `references/etapa-4-otimizacao-velocidade.md` (usa a skill `velocidade-sistema`)
- Etapa 5 → `references/etapa-5-documentacao.md`
- Etapa 6 → `references/etapa-6-deploy-cloudflare.md`
- Etapa 7 → `references/etapa-7-teste-carga-k6.md`
- Etapa 8 → `references/etapa-8-valor-do-sistema.md` (e `references/precificacao.md` para o cálculo)

## 4. Fluxo de trabalho

### Passo 0 — Triagem (antes de qualquer etapa)

Responda, com o usuário, em no máximo 5 perguntas relevantes:

1. Qual problema o sistema resolve e para quem?
2. Qual é o resultado mínimo que prova valor (o MVP)?
3. Há dados pessoais, pagamentos ou conteúdo de terceiros?
4. Existe stack, hospedagem, domínio ou prazo já definidos?
5. Quais etapas o usuário quer percorrer agora?

Produza um **resumo de escopo** (objetivo, usuários, funcionalidades essenciais, fora de escopo, suposições) e peça aprovação para iniciar a Etapa 1.

### Passo 1 — Percorra as etapas em ordem

Ordem padrão 1→8. As Etapas 1 e 8 valem para todos os tipos de projeto vendidos ou cobrados; a 8 usa apenas o que foi realmente feito. Variações aceitáveis:

| Tipo de projeto | Etapas |
|-----------------|--------|
| Site estático / landing page | 1, 2, 4, 6, 8 (sem API; na 4, só itens de front-end; k6 só para o CDN, opcional) |
| API para terceiros | 1, 3, 4, 5, 6, 7, 8 (design = contratos e modelo de dados; na 4, só API e banco) |
| Loja virtual / SaaS | 1 a 8 completas |
| Sistema interno | 1, 2, 3, 6, 8 (4, 5 e 7 conforme público e criticidade) |

Registre a decisão de pular etapas em `docs/00-escopo.md`.

### Passo 2 — Ao fim de cada etapa

Entregue este bloco ao usuário:

```
## Etapa N concluída — <nome>
- Feito: <lista curta, com caminhos de arquivos>
- Verificado: <comandos rodados e resultado real>
- Não verificado / pendente: <honestamente>
- Decisões e suposições: <lista>
- Riscos abertos: <lista com severidade>
- Próxima etapa proposta: <escopo, custo/efeito externo se houver>
Posso começar a próxima etapa?
```

## 5. Estrutura de pastas recomendada

```
projeto/
├── docs/
│   ├── 00-escopo.md
│   ├── 01-requisitos.md
│   ├── 02-design/            (arquitetura.md, fluxos.md, dados.md, design-system.md, motion.md, midia.md)
│   ├── 04-performance.md     (métricas antes/depois e checklist)
│   ├── 05-api/               (openapi.yaml, guia.md, erros.md)
│   ├── 06-deploy.md
│   ├── 07-carga/             (relatorio.md)
│   ├── 08-valor/             (calculo.md, manutencao.md, proposta.md)
│   └── legal/                (politica-privacidade.md, termos.md, ropa.md, ...)
├── api/                      (src/, tests/, .env.example)
├── web/                      (front-end, se houver)
├── load-tests/               (scripts k6)
└── README.md
```

## 6. Definição de "MVP pronto"

- [ ] Fluxo principal do usuário funciona de ponta a ponta em produção (ou em ambiente equivalente).
- [ ] Nenhum segredo no repositório; `.env.example` completo; segredos rotacionáveis.
- [ ] Autenticação e autorização testadas (inclusive acesso a recursos de outro usuário).
- [ ] Dados pessoais mínimos, com política de privacidade, termos e canal do titular publicados.
- [ ] Logs úteis sem dados sensíveis; alertas básicos ligados.
- [ ] Backup e restauração do banco testados pelo menos uma vez.
- [ ] Documentação suficiente para outra pessoa operar (README + OpenAPI + runbook curto).
- [ ] Metas de velocidade (Core Web Vitals e tempo das rotas da API) medidas e registradas.
- [ ] Teste de carga com meta documentada e resultado registrado.
- [ ] Lista de pendências conhecidas e o que ficou fora do MVP.
- [ ] Se houver agente de IA: guardrails aplicados e bateria de ataques rodada (skill `seguranca-agentes-ia`, se instalada) com resultado registrado.
- [ ] Valor do sistema, custos mensais reais e planos de manutenção calculados e aprovados.

## 7. Erros comuns que esta skill previne

- Começar a codar sem escopo e descobrir tarde que faltava pagamento, nota fiscal ou LGPD.
- Tratar segurança como "fase final" e esquecer autorização por objeto (BOLA/IDOR).
- Publicar com `CORS: *`, segredos no Git, console de admin aberto ou erros com *stack trace* na resposta.
- Trocar DNS sem reduzir TTL, exportar a zona ou ter plano de rollback.
- Rodar k6 contra produção sem janela, ou contra sistema de terceiros.
- Afirmar que "está seguro" porque o build passou.
- Fechar um sistema sem saber quanto ele custa e descobrir no fim que o preço não cobre o trabalho, os impostos nem a manutenção.

## 8. Integração opcional com outras skills

Salvo as marcadas como obrigatórias, use se estiverem instaladas: **design/UI** (tokens, componentes e motion), **GSAP** (ScrollTrigger e timelines), **criatividade** (Etapas 1 e 2, obrigatória), **site-premium-ux-ui** (Etapa 2, obrigatória quando há interface: primeiro logo e 3D, depois referência, estilo, paleta, 3D e scroll; já inclui design-completo e estilos-paletas-design), **auditoria OWASP/API** (revisão da Etapa 3), **velocidade-sistema** (Etapa 4), **judicial-sistema** (Etapas 1, 6 e 8), **seguranca-agentes-ia** (Etapas 1 e 3, e antes da 6, sempre que o sistema tiver agente de IA, chatbot ou RAG), **mattpocock** (`grilling`, `domain-modeling`, `to-spec`, `to-tickets`: planejamento na Etapa 1; nela também se pergunta ao usuário se o projeto usará o Obsidian), **scroll-craft** (Etapa 2: sites com scroll e animações) e **humanizer** (Etapa 2: textos do design; e em qualquer texto de site, post, vídeo ou imagem). Skills são apoio: o escopo aprovado pelo usuário continua sendo o limite. **`seguranca-agentes-ia`, as do mattpocock, `scroll-craft` e `humanizer` são opcionais e não vêm neste repositório:** sem elas, faça a mesma atividade à mão, seguindo o texto da etapa, e registre que a skill não foi usada.
