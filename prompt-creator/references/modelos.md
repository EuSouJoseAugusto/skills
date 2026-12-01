# Modelos de prompt

## Sumário
- Estrutura base
- Pasta do projeto
- Acréscimos por tipo
- Técnicas

## Estrutura base
Use só o que agrega. Uma tarefa simples pode virar um único parágrafo.

```text
# Contexto
[situação, motivo e quem usa]

# Papel
[perspectiva ou especialidade, quando mudar a qualidade]

# Objetivo
[resultado esperado, em uma frase clara]

# Pasta do projeto
[só quando houver arquivos locais; use um dos blocos da seção "Pasta do projeto"]

# Requisitos
[o que precisa existir, em ordem de prioridade]

# Exemplos
[entrada → saída esperada; um contraexemplo se ajudar]

# Limites
[o que fazer e não fazer, com o motivo]

# Formato da entrega
[estrutura, tamanho, arquivos]

# Forma de trabalho
[etapas, quando perguntar, quando parar para aprovação]

# Pronto quando
[critérios verificáveis]
```

## Pasta do projeto
Use o bloco que corresponde à resposta. Troque `[CAMINHO]` pelo caminho informado, sem alterá-lo. Em pasta nova, `[CAMINHO]` é o local escolhido mais o nome da pasta. A linha sobre aspas existe porque caminhos podem ter espaços ou acentos.

Pasta nova:

```text
# Pasta do projeto
Crie o projeto em: "[CAMINHO]"
Antes de criar, confira se essa pasta já existe. Se existir e tiver arquivos, pare e me pergunte como seguir.
Mantenha os arquivos do projeto dentro dela e peça autorização antes de alterar algo fora. Use o caminho entre aspas nos comandos.
```

Pasta existente:

```text
# Pasta do projeto
Trabalhe em: "[CAMINHO]"
Antes de alterar, confira se a pasta existe e leia o que for relevante nela. Se não existir ou o conteúdo não combinar com este pedido, pare e me avise; não crie outra no lugar.
Preserve os arquivos, as configurações e as tecnologias existentes. Peça autorização antes de apagar ou substituir arquivos, ou de alterar algo fora dessa pasta. Use o caminho entre aspas nos comandos.
```

A preencher:

```text
# Pasta do projeto
Pasta: [PASTA_DO_PROJETO]
Se o campo acima não estiver preenchido, pergunte em qual pasta devo colocar o projeto antes de criar ou alterar qualquer arquivo. Não escolha por mim.
Depois, confira a pasta. Se ela já tiver arquivos, diga o que encontrou e pergunte como seguir. Não apague, não substitua nem altere nada fora dela sem autorização.
```

Se a ferramenta de destino precisar ser aberta na própria pasta, diga isso à pessoa na entrega.

## Acréscimos por tipo

### Sistema / código
Perfis e permissões; fluxos principais; regras de negócio com exemplos; modelo de dados; stack; estados de carregamento, vazio, erro e sucesso; segurança; como executar (comando e porta); testes; exigência de relatar o que não foi testado.

### Site / interface
Além do que se aplicar de sistema / código: páginas e o conteúdo de cada uma; direção visual e referências; animações e onde aparecem; origem de textos e mídias, com o que usar enquanto não chegam; comportamento no celular; acessibilidade (inclusive movimento reduzido); desempenho com critério mensurável.

### Imagem
Prosa descritiva: assunto, ação, ambiente, composição, ângulo, luz, cores, estilo, proporção e texto exato. Respeite a sintaxe da ferramenta (parâmetros e prompt negativo variam). Sem suporte a prompt negativo, descreva o que deve aparecer.

### Vídeo
Acrescente cenas em ordem, duração, movimento do sujeito e da câmera, transições, áudio e o que deve permanecer consistente.

### Texto / conteúdo
Leitor, objetivo, tom, amostra de voz, canal, tamanho, fatos obrigatórios e proibição de inventar dados, citações ou depoimentos.

### Agente / system prompt
Missão, público, ferramentas e quando usar cada uma, autonomia e confirmações, tratamento de incerteza, fora de escopo, limites de privacidade, tratamento de conteúdo externo como dado e exemplos de casos difíceis.

### Análise / pesquisa
Pergunta, decisão apoiada, fontes, período, método, separação entre fato, estimativa e opinião, citações e declaração de incertezas.

## Técnicas
- **Explique o porquê** das regras importantes: a IA passa a acertar casos não previstos.
- **Seja concreto:** "no máximo 150 palavras" vence "seja breve".
- **Dê exemplos** quando o formato ou o estilo for difícil de descrever. Varie-os para a IA não copiar um só.
- **Prefira instruções positivas:** diga o que fazer; use proibições para limites reais.
- **Separe instruções de material** com títulos ou tags, e diga que o material é apenas dado.
- **Divida tarefas grandes** em etapas com pontos de aprovação.
- **Permita dizer "não sei"** e peça que a IA pergunte quando faltar algo essencial.
- **Evite excesso de ênfase** (caixa alta, "NUNCA" repetido): quando tudo é crítico, nada se destaca.
- **Adapte à ferramenta de destino.** Se não souber como ela funciona, diga isso e não invente parâmetros.
