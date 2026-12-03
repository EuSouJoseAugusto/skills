# Etapa 8 — Valor do sistema pronto e mensalidade

**Objetivo:** calcular quanto vale o sistema que foi realmente construído, quanto custa mantê-lo por mês e transformar isso em uma proposta clara, com base em evidências, e não em promessas.

**Método:** `references/precificacao.md`. Leia-o antes de calcular. **Entrada:** estimativa da Etapa 1, requisitos aprovados e entregáveis das etapas concluídas. **Saída:** `docs/08-valor/` aprovado pelo usuário.

**Esta etapa não cria custos nem envia nada.** Mandar a proposta ao cliente é decisão do usuário e exige confirmação específica.

## 8.1 O preço já combinado continua valendo

Esta é a regra mais importante da etapa. O cálculo final **não altera sozinho** um preço que o cliente já aprovou.

| Situação | O que fazer |
|---|---|
| Preço fechado na Etapa 1 e escopo igual | O preço combinado continua valendo. O cálculo serve para medir o lucro real e melhorar as próximas estimativas |
| Cliente pediu algo além do escopo | Cobre como **aditivo**, de preferência aprovado por escrito antes de construir |
| Levou mais tempo por erro de estimativa | Em geral, o desenvolvedor absorve a diferença e registra o aprendizado. Só negocie se houver motivo real, como informação errada do cliente ou mudança em serviço de terceiro |
| Levou menos tempo | O preço combinado continua valendo. Ele paga o resultado e o risco assumido, não só as horas |
| Algo aprovado não foi entregue | Reduza o valor ou defina uma data de entrega. Não cobre como entregue |
| Ainda não havia preço combinado | O cálculo desta etapa vira a base da proposta |

## 8.2 Inventário do que foi entregue

Liste tudo o que será vendido, com o status real de cada item, usando os termos da regra 7 da `SKILL.md`. **Só venda como testado o que foi testado, e como publicado o que foi aberto no ar.**

| Item | Requisito | Status | Evidência | Valor para o cliente |
|---|---|---|---|---|
| Pagamento por Pix | RF-007 | Testado em sandbox | Teste de webhook aprovado em 02/nov | Recebe sem depender de cartão |
| Teste de carga | RNF-003 | Não feito | Etapa 7 foi pulada | Não pode ser citado na proposta |

Inclua o que costuma passar despercebido e que justifica o preço: segurança, backup, documentação, painéis, acessibilidade, velocidade e documentos jurídicos preparados. Registre também o que **ficou de fora** e os riscos abertos.

## 8.3 Estimado × real

Compare a estimativa da Etapa 1 com o que aconteceu, módulo por módulo.

| Módulo | Horas estimadas | Horas reais | Diferença | Motivo | Quem arca |
|---|---:|---:|---:|---|---|
| Agenda | 30 | 42 | +12 | Regra de feriados descoberta depois | Cliente (aditivo aprovado) |
| Login | 12 | 9 | −3 | Reuso de código | — |

**De onde vêm as horas reais:** use registros, commits e anotações. Se não houver registro, informe que as horas são aproximadas e não apresente o número como exato. Nunca invente horas.

**Guarde o aprendizado:** a diferença média entre estimado e real ajusta a margem de risco e a tabela de horas dos próximos projetos.

## 8.4 Cálculo do valor final

Refaça a conta com os dados reais, seguindo `precificacao.md` (P.3 a P.6), e mostre cada parte:

1. **Custo de produção:** horas reais × valor/hora + custos de terceiros já pagos.
2. **Preço calculado:** aplique impostos e taxas com a divisão da seção P.5.
3. **Preço combinado:** valor aprovado na Etapa 1 + aditivos aprovados, se houver.
4. **Resultado do projeto:** o que sobra depois de impostos e custos, e quanto isso rendeu por hora.
5. **Valor de referência:** conferência com o mercado e com o ganho informado pelo cliente.

```
valor/hora real = (preço recebido − impostos e taxas − custos de terceiros) ÷ horas reais
```

**Exemplo:** preço de R$ 13.100 + aditivo de R$ 850 = R$ 13.950. Com 15% de impostos (R$ 2.092,50) e R$ 300 de custos, sobram R$ 11.557,50. Em 170 horas reais, o rendimento é de cerca de **R$ 68/h**, acima dos R$ 60/h planejados.

Se o valor/hora real ficar abaixo do planejado, diga isso ao usuário com clareza e indique o que aumentou o tempo.

## 8.5 Custos mensais reais

Levante os custos que continuam depois da entrega, com os dados atuais dos provedores usados. **Consulte os preços vigentes e informe a data**, porque eles mudam.

| Serviço | Para que serve | Plano atual | Custo/mês | Limite do plano | O que acontece ao ultrapassar | Quem paga |
|---|---|---|---:|---|---|---|
| Hospedagem | Executar o sistema | | | | | |
| Banco de dados | Guardar os dados e backups | | | | | |
| Domínio | Endereço (divida o valor anual por 12) | | | | | |
| E-mail | Mensagens do sistema | | | | | |
| APIs e IA | Serviços externos | | | | | |
| Gateway de pagamento | Taxa por transação | | | | | |

Se a Etapa 7 foi feita, use a capacidade medida para indicar **em que volume de uso** o plano precisará mudar. Se não foi feita, diga que esse limite não foi medido.

## 8.6 Planos de manutenção

Monte três planos com o cálculo da seção P.7, usando os custos reais de 8.5. Explique ao cliente o que está sendo pago:

| O que a manutenção cobre | Por que importa |
|---|---|
| Hospedagem, domínio e serviços | O sistema continua no ar |
| Backups e teste de restauração | Os dados podem ser recuperados em caso de problema |
| Atualizações de segurança | Reduz o risco de invasão por falhas conhecidas |
| Monitoramento e resposta a falhas | Os problemas são percebidos e tratados |
| Pequenos ajustes | Textos, imagens e melhorias simples dentro das horas inclusas |
| Suporte | Canal e prazo definidos para dúvidas |

**Deixe claro o que não está incluído:** funcionalidades novas, integrações novas, mudanças de design, aumento de plano por crescimento de uso e correção de danos causados por terceiros. Esses itens são orçados à parte.

**Explique também o que acontece sem manutenção:** quem pagará os serviços, quem aplicará as correções e como o cliente receberá código, dados e acessos.

## 8.7 Condições comerciais

Defina e escreva:

- **Pagamento:** por exemplo, 40% na entrada, 30% na entrega parcial e 30% na entrega final; ou parcelado, informando juros e taxas.
- **Mudanças de escopo:** cada novo pedido recebe orçamento e aprovação antes de ser feito.
- **Aceite:** como o cliente aprova a entrega e em quanto tempo, ligado aos critérios de aceite da Etapa 1.
- **Garantia de correção:** período para corrigir defeitos do que foi entregue, sem custo.
- **Propriedade:** a quem pertencem o código, as contas, o domínio e os dados, e o que o cliente recebe ao encerrar o contrato.
- **Atraso e cancelamento:** o que acontece se uma das partes atrasar ou desistir.
- **LGPD:** papéis e responsabilidades sobre dados pessoais, se o desenvolvedor tiver acesso a eles.
- **Validade da proposta:** por exemplo, 15 dias.

Use a skill `judicial-sistema` nos itens contratuais. **Isto não é aconselhamento jurídico nem contábil:** indique a revisão do contrato por advogado(a) e dos impostos por contador(a).

## 8.8 Impostos e quanto sobra

Mostre o resultado no enquadramento atual e compare com a alternativa, usando valores vigentes confirmados (seção P.8).

| Item | Hoje (ex.: CPF) | Alternativa (ex.: MEI ou ME) |
|---|---:|---:|
| Preço do projeto | | |
| Impostos e taxas estimados | | |
| Valor líquido do projeto | | |
| Mensalidade líquida | | |
| Pode emitir nota fiscal? | | |

Se os valores não puderem ser confirmados, deixe a coluna como "confirmar com contador", sem preencher com um palpite.

## 8.9 Produto próprio (SaaS)

Se não há cliente de projeto (cenário B), substitua as seções 8.4, 8.6 e 8.7 pela seção P.9:

- Investimento real feito até aqui e custo mensal real.
- Margem por cliente em cada plano e número de clientes para o equilíbrio.
- Tempo para recuperar o investimento em cenários com poucos, médios e muitos clientes.
- Preços dos planos revisados com os custos reais, principalmente os de IA.

Não informe um "valor de venda da empresa" sem receita real e sem avaliação profissional.

## 8.10 Proposta para o cliente

Escreva em linguagem simples, sem jargão, em `docs/08-valor/proposta.md`:

```
# Proposta — <Sistema>
1. O problema que o sistema resolve
2. O que foi entregue (com status real)
3. O que não está incluído
4. Investimento: valor do projeto e condições de pagamento
5. Em quanto tempo o sistema se paga (com os dados do cliente, sem garantia)
6. Custos mensais de terceiros e quem paga cada um
7. Planos de manutenção (Básico, Padrão, Completo)
8. Como funcionam as mudanças de escopo e a garantia de correção
9. Validade da proposta e próximos passos
```

Fale do resultado para o cliente antes de falar da tecnologia. Horas, valor/hora e margem de risco são dados internos: ficam em `calculo.md` e não entram na proposta, salvo se o usuário pedir.

## 8.11 Entregáveis

```
docs/08-valor/
├── calculo.md          (uso interno: inventário, estimado × real, cálculo, aprendizados)
├── manutencao.md       (custos mensais reais e planos)
└── proposta.md         (documento para o cliente)
```

## 8.12 Critério de pronto e portão

- [ ] Todo item vendido tem requisito, status real e evidência.
- [ ] O que ficou de fora e os riscos abertos estão escritos.
- [ ] O estimado × real foi comparado, com motivo para as diferenças relevantes, e as horas aproximadas estão identificadas.
- [ ] Preço combinado, aditivos e preço calculado estão separados, e nenhum preço aprovado foi alterado sem combinar.
- [ ] Custos mensais foram consultados e têm data.
- [ ] Os três planos de manutenção cobrem os custos e dizem o que incluem e o que não incluem.
- [ ] O valor líquido depois de impostos foi mostrado, e o que não pôde ser confirmado está marcado.
- [ ] A proposta foi escrita em linguagem simples e não promete resultado financeiro.
- [ ] O usuário aprovou os valores. **Nada foi enviado ao cliente sem confirmação específica.**

Ao concluir, apresente o bloco de fechamento (ver `SKILL.md`, seção 4), com o preço final, a mensalidade recomendada e o valor líquido.
