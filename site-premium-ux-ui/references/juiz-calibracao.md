# Calibração do juiz Awwwards (2026-11-23)

Para quem mantém a skill. **Não passe este arquivo ao juiz**: ele julga sem saber o que se espera.

## Como foi feita
- Material gerado por `scripts/juiz.mjs` (7 telas em 1440×900 e 7 em 390×844, folha única e fatos).
- Os sites foram renomeados para "site V/W/X/Y/Z". Um subagente **novo** para cada site em cada rodada, só com `juiz.md` e o material.
- Degradado de propósito: cópia da POLPA **fora de `galeria/`** (no scratchpad, nunca no repositório) com uma folha `degradar.css` que troca toda a tipografia por Arial, reduz os títulos a ~5 vw e esconde as anotações à mão, as colagens e os selos. Cores, renders 3D e textos ficaram iguais, para testar se o juiz se deixa levar pela imagem bonita.

## Resultado por rodada (média ponderada)

| Rodada | Regras | V · TAINÁ (forte) | W · BRUMA | X · POLPA | Y · AURA (média) | Z · POLPA degradada |
|---|---|---|---|---|---|---|
| 1 | tetos iniciais | | | 4,55 | 4,85 | 4,50 |
| 2 | tetos por intenção, desconto por defeito, 3D de render vale | | | 6,00 | 5,75 | 5,40 |
| 3 | defeito descontado uma vez só; tipografia sem caráter limita Criatividade | | 6,00 | 6,15 | 6,20 | 5,05 |
| 4 | Usabilidade: menu escondido no hero aceito se houver ação; cookies só pelo teto | 6,20 | | | 6,20 | 5,45 |
| **5** | **desconto só para defeito que esconde título, ação ou menu (máx. −1,0)** | **6,45** | | | **5,90** | **5,45** |

Notas da rodada 5 por critério (Design / Usabilidade / Criatividade / Conteúdo):
- V · TAINÁ: 6,5 / 6 / 7 / 6,5.
- Y · AURA: 5,5 / 6,5 / 5,5 / 6,5.
- Z · degradada: 5 (teto da fonte do sistema) / 6 / 5 (teto da tipografia sem caráter) / 6,5.

## O que cada rodada ensinou
1. **Tetos grossos achatam tudo.** "Algo quebrado = máximo 4" pegou os três sites por sobreposições pequenas (muitas eram animação no meio), e "3D que é imagem = máximo 4" puniu renders de modelo 3D, que o próprio `replica/PROTOCOLO.md` manda usar. Resultado: os três entre 4,5 e 4,9, sem separação.
2. **Defeito contado duas vezes** (em Design e em Usabilidade) fez o site forte cair abaixo do degradado em Usabilidade.
3. **Sem tipografia própria, o degradado ainda tirava 6,5 em Criatividade** por causa dos renders 3D. O teto "tipografia sem caráter: Criatividade ≤ 5" resolveu.
4. **A POLPA original não serve como "forte"**: Design 7 e Criatividade 7,5, mas sem ação principal e com o menu escondido (Usabilidade 4 a 6). A rubrica também exige ação clara, e o juiz está certo. A BRUMA teve o mesmo padrão.
5. **Falhas pequenas de acabamento já estão na âncora 7.** Descontá-las de novo punia o site mais rico (mais elementos, mais colisões). Com o desconto restrito ao que esconde título, ação ou menu, a TAINÁ separou da AURA.

## Leitura dos números
- **Separação:** forte > média > degradada, cerca de 0,5 entre cada um. Em quatro rodadas seguidas o degradado nunca passou de 5,45.
- **Variação** entre juízes diferentes no mesmo site: cerca de ±0,3 (AURA 6,20 / 6,20 / 5,90). Por isso a regra 7 do `juiz.md`: perto do corte, rode um segundo juiz e fique com a menor nota.
- **Nenhum site da galeria passa de 7,5.** É esperado: são réplicas de estudo (fotos provisórias, textos curtos, corpo de 12 px). As correções que o juiz devolve são concretas e coincidem entre juízes diferentes (ex.: AURA, menu cobrindo "PERTO DE TUDO"; TAINÁ, hero sem nome nem gesto; POLPA, sem ação principal).

## Limites conhecidos
- O juiz não vê movimento: julga só o que as telas paradas mostram.
- `fatos.md` mede o maior texto da página inteira; se esse texto está escondido (ex.: h1 fora da tela), a escala aparece maior do que a que se vê.
- Sites de palco com WebGL levam cerca de 6 min para capturar sem GPU.

## Quando recalibrar
Ao mudar âncoras ou tetos do `juiz.md`: repita com V (TAINÁ), Y (AURA) e Z (degradado, recriado como descrito acima). A ordem tem que se manter, e Z precisa ficar ≤ 5,5.

---

## Calibração da Coerência da experiência (2026-12-01)

Critério novo (peso 25%, liberação exige ≥ 7): julga se vídeos, 3D, componentes e conteúdo formam **um mundo só**. **Não passe estes casos ao juiz.** Eles separam coerente de incoerente e servem de régua para quem mantém a skill; recalibre com tiras reais quando houver sites novos.

### Caso A · A janela que surge na parede (incoerente, teto 4)
Vídeo de IA do hotel Alto Neblina, versão celular, ligado à rolagem: a câmera sobe a montanha e se aproxima do hotel; num ponto **surge uma janela do nada na parede** e o vídeo "entra" nela. Na tira de quadros (números ilustrativos), dois quadros vizinhos mostram a fachada lisa e, no seguinte, uma janela que não existia, com o interior em outra luz. Depois da abertura, o site só tem texto, informações, formulários e poucas imagens.
- **Por que reprova:** (a) elemento que surge do nada e câmera entrando num lugar que não existia → teto 4; (d) o resto do site não dá motivo para rolar → teto 6 (vale o menor, 4).
- **Medida esperada:** o `continuidade-video.mjs` marca pico local (score alto isolado) ou salto de luz no quadro da janela, mas **não** classifica sozinho: quem decide é o olho na tira. Fato sem tira não aplica teto.
- **Correção esperada:** regerar o trecho como um plano contínuo (a câmera passa por uma janela que já existe desde o primeiro quadro, ou o vídeo para na fachada e a cena seguinte nasce de um recurso do mesmo mundo), e dar um gesto a cada seção seguinte.

### Caso B · Mesmo vídeo, câmera que continua (coerente, 7 a 8)
Vídeo de rolagem em que o objeto-herói (um relógio) gira, se abre e se reconstrói num único plano: no quadro 1 e no 14 é o mesmo relógio, mesma luz quente de lado, mesmo grão; o texto de cada capítulo vem dos componentes do kit (split nos títulos, marquee, cursor próprio) na mesma paleta; no celular, o mesmo vídeo em 9:16 gerado do mesmo plano, mesmo objeto. Cada seção seguinte tem um gesto (revelação, lista com imagem, trecho fixo).
- **Medida esperada:** sem corte, sem pico fora do giro, nenhum salto de luz; a tira mostra a evolução contínua.
- **Nota esperada em Coerência:** 7 se tudo combina; 8 se a transição entre cenas é parte da história.

### Caso C · Corte seco entre duas cenas (teto 5)
Duas cenas encadeadas com **troca de plano**: o quadro 8 está no deserto e o 9 num estúdio, com o produto em outro ângulo. O `fatos.md` marca corte (scene score ≥ 0,20; um corte entre cenas escuras parecidas mediu 0,31; cortes entre cenas muito diferentes devem dar mais, mas isso não foi medido aqui). Mesmo que cada cena seja linda, o vídeo de rolagem é **um plano só**.

### Caso D · O produto muda de desenho (teto 5)
O relógio tem 3 ponteiros no vídeo do hero, 2 no vídeo da segunda cena e coroa em outro lado no celular. Nenhum corte, nenhum pico: a medida do ffmpeg não pega. Só a tira lado a lado de desktop e celular mostra. **Lição:** o ffmpeg mede mudança de imagem, não identidade de objeto; a consistência do objeto é julgamento visual.

### Caso E · Vídeo lindo, resto é formulário (teto 6; se for só a abertura, 4)
Cena de rolagem excelente seguida por 5 seções de texto, tabela de preços e formulário, sem nenhum gesto. A tabela de ritmo marca "só texto" em todas. Teste final: é um site, não uma experiência.

### Caso F · Estilos diferentes (teto 6)
Vídeo ultrarrealista quente, produto 3D em Three.js com material plástico e luz fria, componentes do kit em cores neon. Cada um bom isolado; juntos, três mundos.

### Como recalibrar (quando houver material)
1. Gere as tiras com `juiz.mjs` em 3 sites: um coerente (B), um com janela ou corte (A, C) e um só de texto (E). Anonimize.
2. Um subagente **novo** por site, só com `juiz.md` e o material.
3. Esperado: coerente ≥ 7 em Coerência; A ≤ 4; C ≤ 5; E ≤ 6. Fora disso, ajuste os tetos ou o limite de corte do `continuidade-video.mjs` (hoje 0,20).

### O que foi e o que não foi calibrado
- **Medido:** o `continuidade-video.mjs` em 3 vídeos reais (cena contínua do módulo 11 sem corte e sem pico; um corte inserido de propósito, score 0,309; o vídeo de prévia do teste cego r3, corte em 2,76 s, score 0,204). Isto calibrou o limite de 0,20.
- **Não rodado:** nenhum subagente juiz com o critério novo (os casos A a F são descrição, não notas medidas). Os tetos são hipóteses até a primeira rodada real.
