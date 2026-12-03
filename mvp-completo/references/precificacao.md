# Método de precificação (usado nas Etapas 1 e 8)

**Objetivo:** chegar a um preço que cubra o trabalho, os custos e os impostos, que possa ser explicado ao cliente e que venha acompanhado de uma mensalidade sustentável.

A Etapa 1 usa este método para **estimar** o preço antes de construir. A Etapa 8 usa o mesmo método para **fechar** o valor com os dados reais do que foi construído.

> **Regra de honestidade:** todos os números deste arquivo são exemplos ou pontos de partida. Não são pesquisa de mercado nem preço garantido. Sempre apresente o resultado como *estimativa* e mostre as premissas usadas.

## P.1 Primeiro: de qual preço estamos falando?

A skill trata de dois preços diferentes. Não os misture.

| Preço | Quem paga a quem | Exemplo | Onde é definido |
|---|---|---|---|
| **Preço do sistema** | O cliente paga ao desenvolvedor para construir e manter | R$ 13.100 + R$ 360/mês | Este arquivo |
| **Preço do serviço** | O usuário final paga pelo uso do sistema | Plano de R$ 79/mês | Etapa 1, seção 1.0 |

Identifique também o cenário, porque ele muda o cálculo:

| Cenário | O que calcular |
|---|---|
| **A. Sistema para um cliente** | Preço do projeto + mensalidade de manutenção |
| **B. Produto próprio (SaaS)** | Investimento, custo mensal e ponto de equilíbrio (seção P.9). Não há projeto para cobrar |
| **C. Produto próprio com clientes de implantação** | Os dois: taxa de implantação (P.2 a P.7) + planos do serviço (P.9) |

## P.2 Dados que precisam ser perguntados

Pergunte só o que ainda não foi informado. Sem o valor/hora ou a renda desejada, faça uma suposição explícita e peça confirmação.

1. Renda mensal desejada e custos fixos de trabalho (computador, internet, ferramentas, assinaturas).
2. Horas por mês realmente disponíveis para projetos.
3. Enquadramento fiscal: CPF, MEI ou outro tipo de empresa.
4. Tipo de cliente: pessoa física, pequena empresa ou empresa maior.
5. Orçamento conhecido do cliente e valor que o sistema gera para ele, se houver essa informação.

## P.3 Passo 1: calcular o valor/hora

Nem toda hora de trabalho é paga. Prospecção, reuniões, estudo e administração também tomam tempo, então a conta usa só as horas faturáveis.

```
horas faturáveis por mês = horas de trabalho × 0,60
valor/hora = (renda desejada + custos fixos mensais) ÷ horas faturáveis
```

**Exemplo:** renda de R$ 5.000 + custos de R$ 500 = R$ 5.500. Com 160 h de trabalho, são cerca de 96 h faturáveis. R$ 5.500 ÷ 96 ≈ R$ 57, arredondados para **R$ 60/h**.

Os 60% são um ponto de partida. Ajuste com o histórico real da pessoa.

## P.4 Passo 2: transformar requisitos em horas

Cada requisito aprovado vira uma linha, ligada ao seu código (RF-xxx). **Requisito sem linha não tem preço; linha sem requisito não deve existir.**

| Módulo | Requisitos | Complexidade | Horas | Por que custa isso |
|---|---|---|---:|---|
| Login e perfis | RF-001 a RF-003 | Média | 12 | Sessão, recuperação de senha, permissões |

Use as faixas abaixo só quando não houver histórico. Prefira sempre o tempo real de projetos anteriores.

| Módulo típico | Faixa inicial (horas) |
|---|---:|
| Página única | 10–20 |
| Site institucional com várias seções | 20–45 |
| Login, perfis e recuperação de senha | 8–20 |
| Cada cadastro simples (CRUD) | 4–10 |
| Painel administrativo | 15–40 |
| Pagamento (Pix/cartão com webhook) | 12–30 |
| Assinatura recorrente | 20–40 |
| Integração com API externa | 6–25 cada |
| Funcionalidade com IA | 15–60 |
| Efeitos 3D e animação elaborada | 15–50 |
| Design (logo não incluída) | 15–40 |
| Segurança e testes | 15–25% das horas de construção |
| Documentação e deploy | 6–20 |

**Não esqueça o trabalho invisível:** reuniões, revisões com o cliente, testes, correções, documentação jurídica, deploy, DNS e treinamento.

## P.5 Passo 3: calcular a faixa de preço

```
horas ajustadas = horas estimadas × (1 + margem de risco)
subtotal = (horas ajustadas × valor/hora) + custos de terceiros do projeto
preço = subtotal ÷ (1 − impostos − taxas de recebimento)
```

**Divida em vez de somar.** Somar 15% sobre R$ 10.000 dá R$ 11.500, mas, ao pagar 15% de R$ 11.500, sobram R$ 9.775. Dividindo por 0,85, o preço é R$ 11.765 e sobram os R$ 10.000 planejados.

| Valor | Margem de risco | Quando usar |
|---|---:|---|
| **Mínimo** | 10% | Escopo muito claro e tecnologia conhecida. Abaixo disso, reduza o escopo em vez de dar desconto |
| **Recomendado** | 25% | Situação normal |
| **Máximo** | 40% | Integrações desconhecidas, cliente indeciso, prazo apertado ou dados sensíveis |

**Exemplo completo** (sistema de agendamento: 144 h, R$ 60/h, R$ 300 de custos, 15% de impostos):

| Valor | Horas ajustadas | Subtotal | Dividido por 0,85 | Arredondado |
|---|---:|---:|---:|---:|
| Mínimo | 158,4 | R$ 9.804 | R$ 11.534 | **R$ 11.500** |
| Recomendado | 180 | R$ 11.100 | R$ 13.059 | **R$ 13.100** |
| Máximo | 201,6 | R$ 12.396 | R$ 14.584 | **R$ 14.600** |

## P.6 Passo 4: conferir com o mercado e com o valor gerado

O custo define o piso. O mercado e o valor gerado mostram até onde o preço pode ir.

**Referência para sites de empresas locais** (post "Quanto cobrar por site em 2026?", @fgoncalvesreal, 16/out/2026, opinião de um criador, sem verificação independente):

| Tipo | Faixa citada |
|---|---|
| Página única | R$ 800 a R$ 1.200 |
| Site institucional | R$ 1.500 a R$ 2.500 |
| Site com 3D e animação | R$ 2.000 a R$ 4.000 |
| Manutenção mensal | A partir de R$ 100 |

Essa tabela **não vale para sistemas com login, banco de dados ou pagamento**, que exigem bem mais trabalho. Para esses casos, use o cálculo por horas.

**Valor gerado.** Pergunte ao cliente quanto o sistema economiza ou traz por mês e use a resposta para mostrar em quanto tempo o investimento se paga:

```
meses para se pagar = preço do sistema ÷ ganho mensal informado pelo cliente
```

**Exemplo:** um ganho de R$ 2.000/mês em um sistema de R$ 13.100 se paga em cerca de 7 meses. Nunca prometa esse resultado: ele é uma conta com os dados do cliente, não uma garantia.

## P.7 Passo 5: montar a mensalidade de manutenção

A mensalidade é o que transforma uma venda em receita recorrente. Ela cobre custos reais e trabalho contínuo.

```
mensalidade = (infraestrutura + horas inclusas × valor/hora) ÷ (1 − impostos − taxas)
```

**Exemplo** (R$ 120 de infraestrutura, R$ 60/h, 15% de impostos):

| Plano | Inclui | Horas/mês | Cálculo | Mensalidade |
|---|---|---:|---:|---:|
| **Básico** | Hospedagem, backup, atualizações de segurança, monitoramento | 1 | R$ 180 ÷ 0,85 = R$ 212 | **R$ 220** |
| **Padrão** | Básico + pequenos ajustes e suporte em horário comercial | 3 | R$ 300 ÷ 0,85 = R$ 353 | **R$ 360** |
| **Completo** | Padrão + melhorias, relatório mensal e atendimento prioritário | 6 | R$ 480 ÷ 0,85 = R$ 565 | **R$ 570** |

Regras:

- **Piso:** nunca cobre menos do que infraestrutura + 1 hora de trabalho, já com impostos. A mensalidade de R$ 100 do post só faz sentido para site simples com hospedagem barata.
- **Quem paga a infraestrutura:** se o cliente pagar direto ao provedor, retire esse valor do cálculo. Deixe as contas em nome do cliente sempre que possível.
- **Custo variável:** IA, SMS e e-mail transacional crescem com o uso. Defina um limite incluso e o que acontece ao ultrapassá-lo.
- **Escreva em cada plano:** horas inclusas, se horas não usadas acumulam, prazo de resposta, canal de atendimento, valor da hora extra, reajuste anual e aviso para cancelar.
- **Sem promessa impossível:** só ofereça disponibilidade ou prazo de resposta que a pessoa consiga cumprir sozinha, inclusive à noite e em feriados.

## P.8 Impostos: CPF, MEI ou empresa

Como impostos, limites e atividades permitidas mudam, **não grave valores como definitivos: confirme os vigentes em fontes oficiais ou com um contador**. Para a estimativa, use 15% de reserva e deixe claro que é uma suposição.

| Enquadramento | Como recebe | O que observar |
|---|---|---|
| **CPF (autônomo)** | Recibo ou RPA, sem nota fiscal | Imposto de renda pela tabela progressiva (Carnê-Leão quando o pagador é pessoa física). Empresas podem reter IR e INSS, e muitas exigem nota fiscal |
| **MEI** | Nota fiscal | Imposto mensal fixo e teto de faturamento. **Confirme se a atividade de desenvolvimento é permitida**, porque nem toda atividade de TI é |
| **Outra empresa (ME/Simples)** | Nota fiscal | Tem contador e custos fixos, mas costuma atender melhor quem fatura mais ou vende para empresas |

Mostre sempre **quanto sobra** depois dos impostos, e não só o preço. A definição do enquadramento é com um contador.

## P.9 Cenário B: produto próprio (SaaS)

Sem um cliente de projeto, o cálculo responde a outras perguntas: quanto foi investido e quantos clientes pagam a conta.

```
investimento = horas × valor/hora + custos do projeto
margem por cliente = preço do plano − custo variável por cliente − taxas sobre o preço
clientes para o equilíbrio = custos fixos mensais ÷ margem por cliente (arredonde para cima)
meses para recuperar = investimento ÷ (clientes × margem por cliente − custos fixos mensais)
```

**Exemplo:** R$ 10.800 de investimento, plano de R$ 79, R$ 12 de IA por cliente, 5% de taxas (R$ 3,95), custos fixos de R$ 760/mês (infraestrutura + 6 h de manutenção):

- Margem por cliente: 79 − 12 − 3,95 = **R$ 63,05**.
- Equilíbrio: 760 ÷ 63,05 = 12,05, ou seja, **13 clientes**.
- Com 40 clientes: 40 × 63,05 − 760 = R$ 1.762/mês, e o investimento volta em cerca de **7 meses**.

Esses resultados dependem de conseguir e manter clientes, então não são projeção garantida. Inclua impostos conforme o enquadramento.

## P.10 Erros que este método evita

- Cobrar só pelas horas de código e esquecer reuniões, testes e deploy.
- Copiar a tabela de sites para um sistema com banco de dados.
- Somar impostos em vez de dividir, e receber menos do que o planejado.
- Dar desconto sem reduzir o escopo.
- Vender manutenção "ilimitada" por valor fixo.
- Apresentar estimativa como preço fechado ou prometer resultado financeiro ao cliente.
