# Banco de perguntas

Isto é um cardápio, não um questionário. Escolha só as perguntas ainda sem resposta que mais mudam o resultado, no máximo 3 por rodada, e adapte a linguagem ao nível da pessoa.

## Sumário
- Geral
- Pasta do projeto
- Sistema / código
- Site / interface
- Imagem / vídeo
- Texto / conteúdo
- Agente / system prompt
- Análise / pesquisa
- Quando a resposta é vaga
- Exemplo de rodada

## Geral (comece aqui)
- O que você quer conseguir com isso? Que problema resolve?
- Quem vai usar ou ver o resultado?
- Em qual IA ou ferramenta o prompt será usado?
- Imagine que ficou perfeito: o que você vê ou consegue fazer?
- Você já tentou antes? O que saiu errado?
- Tem um exemplo parecido com o que quer? E um que não quer?
- Existe algo obrigatório ou proibido?
- Está começando do zero ou melhorando algo que já existe?

## Pasta do projeto
Obrigatória quando o prompt for criar ou alterar arquivos no computador da pessoa. A pergunta, as opções e as regras estão em "Pasta do projeto" no `SKILL.md`. Complementos:
- (Nova) Onde criar e com qual nome?
- (Existente) Qual o caminho completo? O que há nela e deve ser preservado?

## Sistema / código
- Quais são os perfis de usuário e o que cada um faz?
- Qual é o fluxo principal, do início ao fim?
- Quais funções são essenciais na primeira versão e quais podem esperar?
- Quais regras de negócio existem? (ex.: o que acontece ao cancelar um pedido)
- Que dados precisam ser guardados? Há dados pessoais ou sensíveis?
- Já há stack definida ou código existente que deve ser preservado?
- Há integrações (pagamento, e-mail, outras APIs)?
- É protótipo, estudo ou uso real?
- Onde vai rodar? Há porta, sistema operacional ou restrição específica?

## Site / interface
Use junto com as perguntas de sistema / código que fizerem sentido.
- Quais páginas ou seções precisam existir?
- Qual o estilo visual? Há um site de referência? O que nele agrada?
- Há animações, 3D ou efeitos de rolagem? Em quais páginas?
- De onde virão textos, fotos e vídeos? Se serão gerados, quem gera, em qual ferramenta e há limite de custo?
- Precisa de formulário, login ou pagamento, ou é só apresentação?
- Será publicado ou vai rodar só no computador?

## Imagem / vídeo
- Qual é o assunto principal e o que está acontecendo?
- Qual o estilo? (foto realista, ilustração, 3D...)
- Qual o enquadramento, o ângulo, a iluminação e o clima?
- Qual a proporção e onde será publicado?
- Haverá texto na peça? Qual, exatamente?
- Há imagem de referência? O que manter dela?
- (Vídeo) Qual a duração, o movimento de câmera, as cenas e o áudio?

## Texto / conteúdo
- Quem vai ler e o que essa pessoa já sabe?
- O que o leitor deve entender ou fazer depois?
- Qual o tom? Há um texto seu que sirva de exemplo?
- Qual o tamanho, o formato e o canal?
- Quais fatos e fontes devem ser usados? O que não pode ser inventado?

## Agente / system prompt
- Qual é a missão do agente e quem conversa com ele?
- O que ele pode fazer sozinho e o que exige confirmação?
- Quais ferramentas e fontes de informação ele terá?
- O que fazer quando não souber a resposta ou o pedido estiver fora do escopo?
- Quais situações difíceis ele vai encontrar? Como deve reagir?
- Que dados ele não pode revelar?

## Análise / pesquisa
- Que decisão essa análise vai apoiar?
- Quais dados ou fontes serão usados? Qual período?
- Como separar fatos de estimativas?
- Em que formato você quer a conclusão?

## Quando a resposta é vaga
| A pessoa diz | Descubra |
|---|---|
| "bonito", "moderno" | Qual referência? O que nela agrada: cores, espaço, animação, tipografia? |
| "completo" | Quais funções precisam existir? Liste uma proposta para ela cortar ou aumentar. |
| "rápido" | O que precisa ser rápido, em quanto tempo e com quantos dados? |
| "seguro" | Quem não pode acessar o quê? Que dados precisam de proteção? |
| "ultrarrealista" | Realismo visual, dos dados, do comportamento, ou todos? |
| "profissional" | Para qual público? Mostre dois ou três tons para escolher. |
| "igual ao X" | Qual parte do X? Não copie marca nem conteúdo protegido. |
| "na área de trabalho", "na pasta de sempre" | Qual o caminho completo? A pasta é nova ou já tem arquivos? |

## Exemplo de rodada
Pedido: "quero um prompt para um sistema de barbearia".

> Entendi: um prompt para a IA construir um sistema para barbearia. Antes, três pontos:
>
> 1. **Qual problema mais incomoda hoje?** (a) agendamentos confusos, o que recomendo como ponto de partida se for o caso comum; (b) controle financeiro; (c) cadastro de clientes; (d) outro.
> 2. **Quem vai usar?** (a) só o dono; (b) dono e barbeiros; (c) também os clientes, que agendam sozinhos.
> 3. **É para uso real ou estudo/portfólio?** Isso muda o nível de segurança e de publicação exigido.

Na rodada seguinte, junto com a ferramenta:

> 4. **Em qual ferramenta vai usar o prompt?** (a) Claude Code; (b) um construtor de sites na web; (c) outra.
> 5. **Se a ferramenta criar os arquivos no seu computador, em qual pasta o projeto vai ficar?** (a) pasta nova: onde e com qual nome, o que recomendo para um projeto do zero; (b) pasta que já existe: envie o caminho completo; (c) decidir depois.
