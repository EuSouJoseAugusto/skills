# Etapa 1 — Requisitos, segurança e questões jurídicas

**Objetivo:** transformar uma ideia em um escopo de MVP verificável, com riscos de segurança e de conformidade legal identificados *antes* de desenhar ou codar.

**Skill obrigatória:** `criatividade` (ver 1.0). **Skills de apoio (planejamento, do repositório mattpocock/skills):** `grilling`, `domain-modeling`, `to-spec`, `to-tickets` (ver 1.0.1). **Entrada:** resumo de escopo do Passo 0. **Saída:** `docs/01-requisitos.md` aprovado.

## 1.0 Mentalidade e criatividade — foco em receber pelo serviço (obrigatório)

> **"A sua fé é o limite de tudo aquilo que você pode fazer. Se você tiver fé que este projeto irá dar certo, este projeto irá dar certo!"**

Esta é a postura de trabalho da skill: planejar e construir como quem **espera o projeto dar certo**. A fé move a execução; os números confirmam o caminho (o primeiro cliente pagante é o termômetro). Isso não dispensa evidência: continue diferenciando *planejado*, *implementado*, *testado* e *publicado*.

**Use a skill `criatividade` para criar os requisitos.** Carregue-a no início desta etapa e aplique o método dela (entender o problema certo, divergir, convergir, testar com pré-mortem, entregar um leque de opções **segura, ousada e fora da caixa**, com recomendação e primeiro passo).

**Foco do projeto:** **prestar um serviço cujo objetivo principal é receber por ele**, de preferência como **SaaS + IA** (assinatura recorrente, créditos ou cobrança por uso, com a IA entregando o valor central do serviço). Todo requisito deve responder: *isso ajuda o cliente a pagar, a continuar pagando ou a indicar?*

Aplique a criatividade a estas perguntas, gerando ao menos 3 alternativas para cada e escolhendo com critério:

| Tema | O que definir |
|---|---|
| Oferta | Qual resultado concreto o cliente compra? Para quem exatamente? Por que pagaria hoje? |
| Onde a IA entrega valor | Qual tarefa a IA faz melhor, mais rápido ou mais barato que a alternativa? O que o usuário vê e sente? |
| Modelo de cobrança | Assinatura mensal/anual, créditos, por uso ou híbrido; planos, preços, *trial* ou garantia; Pix, cartão e recorrência |
| Economia da unidade | Custo de IA por usuário/uso, margem, limites por plano, proteção contra abuso e custo descontrolado |
| Caminho até o 1º pagamento | Menor fluxo que leva do cadastro ao pagamento e à entrega do serviço |
| Aquisição e retenção | Primeiros clientes (onde estão), pré-venda, indicação, o que faz o cliente ficar |
| Métricas de receita | MRR, conversão de teste em pago, *churn*, CAC e LTV (metas simples para o mês 1 e o mês 12) |

Regras:

- No MoSCoW (1.2), o fluxo **cadastro → pagamento → entrega do serviço** é sempre *Must*. Funcionalidade que não leva à receita ou à retenção tende a ser *Could* ou *Won't*.
- Registre a escolha, as alternativas descartadas e o pré-mortem ("se este projeto falhar, por quê?") no ADR de modelo de negócio.
- Cobrança, IA com dados pessoais e publicidade têm obrigações legais: use `judicial-sistema` (CDC, LGPD, pagamentos, IA).

## 1.0.1 Planejamento com as skills do mattpocock e escolha do Obsidian

**a) Pergunte ao usuário, no início da Etapa 1, se o projeto usará o Obsidian** (mapa do projeto no cofre do usuário, no caminho definido nas instruções do agente; se não houver, pergunte qual é). Ofereça as opções: **sim** (criar `Projetos/<nome>.md` a partir do modelo, linkar no `00-Index.md` e atualizar ao fim de cada etapa), **não** (documentação só em `docs/` do projeto) ou **decidir depois**. Registre a resposta no `docs/01-requisitos.md` (campo "Obsidian: sim/não") e respeite-a nas etapas seguintes. Não crie nem altere nada no cofre sem essa resposta.

**b) Use as skills de planejamento do mattpocock** (se instaladas), de forma proporcional ao tamanho do projeto:

| Skill | Quando usar na Etapa 1 |
|---|---|
| `grilling` (ou `grill-me`) | Depois do levantamento (1.1): interrogar o plano até não restarem decisões em aberto. Faça rodadas curtas, com recomendação em cada pergunta. |
| `grill-with-docs` / `domain-modeling` | Quando o domínio tiver vocabulário próprio: gerar `GLOSSARY.md` e ADRs (decisões) já na Etapa 1. |
| `to-spec` | Transformar a conversa aprovada na especificação do MVP (sintetiza, sem nova entrevista). |
| `to-tickets` | Quebrar a especificação em tickets pequenos e ordenados, para guiar as Etapas 2 e 3. |
| `research` | Investigar APIs, leis ou fontes oficiais em segundo plano. |
| `wayfinder` | Só em projetos grandes demais para uma sessão. |

Regras: essas skills **não** substituem `criatividade` nem o portão de aprovação. Se `to-spec`/`to-tickets` quiserem publicar em um issue tracker externo, **peça confirmação específica**; por padrão, salve os arquivos localmente em `docs/`. O entregável final continua sendo o `docs/01-requisitos.md` aprovado.

## 1.1 Levantamento (entrevista curta)

Pergunte somente o que muda decisões. Cubra:

| Tema | Perguntas-chave |
|------|-----------------|
| Problema | Que dor resolve? Como é resolvida hoje? Como saberemos que funcionou (métrica)? |
| Usuários | Quem usa? Há perfis (cliente, admin, operador)? Há menores de idade? |
| Funções | O que é *indispensável* para o primeiro lançamento? O que fica para depois? |
| Dados | Quais dados são coletados? Pessoais? Sensíveis (saúde, biometria, origem racial, religião, etc.)? Financeiros? |
| Integrações | Pagamento, frete, e-mail/SMS, ERP, nota fiscal, login social? |
| Restrições | Orçamento, prazo, stack obrigatória, hospedagem, equipe que vai manter. |
| Escala | Usuários esperados no mês 1 e em 12 meses; picos (promoções, campanhas). |
| Receita | Quem paga? Quanto? Como (assinatura, créditos, uso)? Quanto custa a IA por usuário? Qual é o plano de preços do mês 1? |
| Operação | Quem atende suporte? Quem responde a incidentes? Quem recebe pedidos do titular de dados? |

## 1.2 Escopo do MVP (MoSCoW)

Classifique cada funcionalidade como **Must** (sem isso não lança), **Should**, **Could**, **Won't (agora)**. O MVP contém apenas os *Must*, mais o mínimo de *Should* que o usuário justificar. Registre os *Won't* para evitar expansão de escopo.

## 1.3 Requisitos funcionais (RF) e critérios de aceite

Formato obrigatório, um por linha:

```
RF-007 | Como cliente, quero pagar por Pix para finalizar a compra sem cartão.
Aceite: dado um carrinho válido, quando escolho Pix, então recebo QR/copia-e-cola com expiração de 30 min e o pedido muda para "aguardando pagamento"; ao confirmar o webhook assinado, muda para "pago".
Prioridade: Must | Risco: pagamento | Dados: valor, id do pedido
```

Sem critério de aceite testável, o requisito não está pronto.

## 1.4 Requisitos não funcionais (RNF) com números

- **Desempenho:** ex.: p95 < 500 ms nas rotas de leitura; LCP < 2,5 s em 4G.
- **Disponibilidade:** ex.: 99,5 % (aceita ~3,6 h de indisponibilidade/mês).
- **Capacidade:** ex.: 200 usuários simultâneos, 50 req/s sustentados (será validado na Etapa 7).
- **Segurança:** autenticação, autorização, criptografia em trânsito e em repouso, auditoria.
- **Privacidade:** minimização, retenção, direitos do titular.
- **Acessibilidade:** WCAG 2.2 AA (obrigação legal prática no Brasil, ver skill jurídica).
- **Manutenibilidade, observabilidade, backup (RPO/RTO).**

## 1.5 Inventário de dados (base da LGPD)

Tabela obrigatória:

| Dado | Titular | Finalidade | Base legal | Sensível? | Onde fica | Quem acessa | Retenção | Compartilhado com |
|------|---------|-----------|------------|-----------|-----------|-------------|----------|-------------------|

Regras: colete o mínimo; não armazene o que não usar; dados de cartão **não** passam pelo seu servidor (use o gateway/tokenização); defina prazo de exclusão para cada dado.

## 1.6 Modelagem de ameaças (rápida e útil)

1. **Desenhe o fluxo de dados** (usuário → front → API → banco → terceiros) e marque as *fronteiras de confiança*.
2. **Aplique STRIDE** em cada fluxo: Spoofing (falsificação), Tampering (adulteração), Repudiation (repúdio), Information disclosure (vazamento), Denial of service (negação de serviço), Elevation of privilege (escalada).
3. **Pontue** probabilidade × impacto (baixa/média/alta).
4. **Atribua controle** a cada ameaça média/alta e vincule a um requisito.

Ameaças que quase todo MVP precisa tratar:

| Ameaça | Controle mínimo |
|--------|-----------------|
| Acesso a dados de outro usuário (BOLA/IDOR) | Autorização por objeto em toda rota; testes de acesso cruzado |
| Força bruta e *credential stuffing* | Rate limit por IP e por conta, bloqueio progressivo, MFA para admin |
| Injeção (SQL/NoSQL/comando) | Consultas parametrizadas, validação por schema |
| XSS / CSRF | Escape de saída, CSP, cookies `HttpOnly`+`SameSite`, token CSRF quando usar cookies |
| Vazamento de segredos | Variáveis de ambiente, scanners de segredos no CI, rotação |
| Upload malicioso | Lista de tipos, limite de tamanho, renomear, armazenar fora do webroot, antivírus se necessário |
| Fraude de pagamento / webhook falso | Assinatura do webhook, idempotência, conciliação |
| Enumeração de usuários | Mensagens genéricas em login e recuperação de senha |
| Dependências vulneráveis | `npm audit`/Dependabot, *lockfile*, revisão de pacotes novos |
| Negação de serviço | Rate limit, limites de payload e de paginação, cache, CDN/WAF |

Referências para consulta: OWASP Top 10 (web), OWASP API Security Top 10 (2023), OWASP ASVS (nível 1 para MVP, nível 2 se houver dados sensíveis ou dinheiro).

**Se o sistema tiver agente de IA, chatbot ou RAG:** use a skill `seguranca-agentes-ia` (opcional; sem ela, use `seguranca-completa` ou faça à mão) para definir o nível de risco e os guardrails já nesta etapa. Cada guardrail escolhido vira requisito, e as horas dele entram na estimativa de preço (1.9).

## 1.7 Jurídico mínimo (se a skill `judicial-sistema` não estiver disponível)

Ao menos: (a) definir controlador e operadores e **base legal** por finalidade (LGPD); (b) política de privacidade e termos de uso claros; (c) canal para o titular exercer direitos; (d) aviso e preferências de cookies (recusar não essencial); (e) se vender a consumidor: dados do fornecedor (razão social, CNPJ, endereço, contato) visíveis, preço total claro, **direito de arrependimento de 7 dias** em compras online, política de troca/garantia e SAC; (f) guarda de **registros de acesso por 6 meses** (Marco Civil); (g) não armazenar dados de cartão; (h) licenças de bibliotecas, fontes e imagens conferidas; (i) acessibilidade básica. **Isto não substitui revisão de advogado**; indique ao usuário que contratos e documentos finais devem ser revisados por profissional habilitado.

## 1.8 Riscos, premissas e decisões

- **Registro de riscos:** descrição, probabilidade, impacto, mitigação, responsável.
- **ADRs (decisões de arquitetura) curtas:** contexto → decisão → alternativas → consequências. Registre as escolhas de stack, banco, hospedagem e provedores de pagamento.
- **Custos estimados:** hospedagem, domínio, e-mail, gateway (taxas por transação), CDN, monitoramento.

## 1.9 Estimativa de preço do sistema (obrigatória)

**Sempre entregue os requisitos junto com o preço daquele sistema, com aqueles requisitos.** Assim, a pessoa decide o escopo já sabendo quanto ele custa. Siga o método de `references/precificacao.md` e apresente o resultado **na mesma resposta dos requisitos**.

Esta é a estimativa do preço do **sistema** (quanto se cobra para construí-lo e mantê-lo). O preço que o usuário final paga pelo serviço é definido na seção 1.0. Se for um produto próprio, sem cliente de projeto, apresente investimento, custo mensal e ponto de equilíbrio (seção P.9).

Faça nesta ordem:

1. **Pergunte o que falta** (seção P.2): renda desejada ou valor/hora, enquadramento fiscal e tipo de cliente. Se não houver resposta, use suposições claramente marcadas.
2. **Calcule o valor/hora** (seção P.3).
3. **Transforme cada requisito em horas** (seção P.4), incluindo testes, segurança, reuniões, documentação e deploy.
4. **Calcule a faixa** mínimo, recomendado e máximo (seção P.5).
5. **Compare com o mercado e com o valor gerado** (seção P.6).
6. **Estime a mensalidade** nos planos Básico, Padrão e Completo (seção P.7).
7. **Informe o impacto de cada requisito**, para que o escopo possa ser ajustado sem dar desconto às cegas.

Apresente neste formato:

```markdown
## Estimativa de preço — <Sistema>
**Status:** estimativa, não é proposta final.

### Tabela por requisito
| Módulo | Requisitos | Prioridade | Horas | Valor estimado |

### Como cheguei ao valor
- Valor/hora: R$ X (renda de R$ X + custos de R$ X ÷ X horas faturáveis)
- Horas estimadas: X
- Margem de risco: X%
- Custos de terceiros no projeto: R$ X
- Impostos e taxas: X% (suposição: enquadramento X)

### Faixa de preço
| Mínimo | Recomendado | Máximo |
Por que recomendo este valor: <motivo>

### O que muda o preço
| Se retirar ou adicionar | Muda quanto | O que se perde ou ganha |

### Mensalidade prevista
| Plano | O que inclui | Valor/mês |
Custos de terceiros estimados: R$ X/mês (a confirmar na Etapa 8)

### Premissas e o que não está incluído
- <lista>
```

**Exemplo de ajuste de escopo:**

| Se retirar | Reduz cerca de | O que se perde |
|---|---:|---|
| Pagamento por cartão (mantém Pix) | R$ 1.500 | Clientes que preferem pagar no cartão |
| Painel de relatórios (*Could*) | R$ 2.000 | Relatórios automáticos, que podem entrar em uma segunda fase |

Regras:

- **Todo requisito *Must* e *Should* aprovado entra na conta.** Os *Could* aparecem como opcionais, cada um com seu preço.
- **Se o orçamento for menor que o mínimo, corte o escopo.** Não reduza o preço mantendo o mesmo trabalho.
- **Se o escopo mudar, recalcule** antes de pedir a aprovação.
- **A faixa é uma estimativa.** Ela vira preço fechado quando o usuário a aprovar para esse fim, e o fechamento acontece na Etapa 8 ou em uma proposta específica.

## 1.10 Template de `docs/01-requisitos.md`

```
# Requisitos — <Sistema>
0. Oferta, modelo de receita e economia da unidade (criatividade)
1. Visão e métricas de sucesso
2. Usuários e perfis
3. Escopo do MVP (Must/Should/Could/Won't)
4. Requisitos funcionais (RF) com critérios de aceite
5. Requisitos não funcionais (RNF) com números
6. Inventário de dados e base legal
7. Modelagem de ameaças (fluxo, STRIDE, controles)
8. Matriz jurídica (lei → obrigação → como atendemos → status)
9. Integrações e dependências externas
10. Riscos, premissas e ADRs
11. Custos estimados
12. Estimativa de preço do sistema e mensalidade prevista
13. Perguntas em aberto
```

## 1.11 Critério de pronto e portão

- [ ] Oferta, modelo de cobrança, preços e custo de IA por usuário definidos com alternativas geradas por criatividade e a escolha justificada.
- [ ] O fluxo cadastro → pagamento → entrega está como *Must* e tem critérios de aceite.
- [ ] Cada RF tem critério de aceite testável e prioridade.
- [ ] Cada RNF tem número e forma de medir.
- [ ] Cada ameaça média/alta tem controle atribuído a um requisito.
- [ ] Cada dado pessoal tem finalidade, base legal, retenção e responsável.
- [ ] Matriz jurídica preenchida e lista de documentos a produzir.
- [ ] Cada requisito aprovado está na estimativa de preço, com horas e valor, e as premissas estão escritas.
- [ ] Faixa de preço (mínimo, recomendado, máximo) e mensalidade prevista foram apresentadas junto com os requisitos.
- [ ] Usuário respondeu se usará o Obsidian no projeto (sim/não/depois) e a resposta está registrada.
- [ ] Plano interrogado (com `grilling`, se instalada; decisões abertas resolvidas ou registradas) e, se aplicável, glossário/ADRs e tickets criados com as skills do mattpocock.
- [ ] Usuário aprovou o escopo, a estimativa de preço e as suposições por escrito na conversa.

Antes de passar para a Etapa 2, apresente o bloco de fechamento (ver `SKILL.md`, seção 4) e pergunte se pode começar.
