# Identidade visual única (por site)

Estilo é vocabulário (glassmorphism, brutalismo...). **Identidade** é o que faz este site ser só desta marca. Dois sites no mesmo estilo têm de parecer de marcas diferentes.

## Ficha de identidade: `design/IDENTIDADE.md` (antes de construir)
Preencha com o usuário depois das escolhas do bloco 3 e valide junto com o brief.

```markdown
# Identidade — <Marca>
- Ideia em uma frase: <o que só este site diz>
- Cena de abertura (surreal + ultrarrealista): <elemento + acontecimento impossível + quadro final>
- Paleta (hex): fundo #… · superfície #… · texto #… · acento #… — tirada de: <quadro-chave / produto / foto>
- Fontes: título <família, peso> · corpo <família> · detalhe <família ou nenhuma>
- Forma: raio <0 / 4 / 24 px…> · borda <…> · sombra <nenhuma / elevação real>
- Gesto de assinatura (1): <ex.: a carga é o logo enchendo de calda; cursor vira lupa; capítulos com número gigante>
- Tratamento de imagem: <luz, grão, cor, enquadramento>
- Voz do texto: <3 adjetivos + uma frase de exemplo>
- O que NÃO é: <looks de anti-cliches.md §1 que ficam proibidos aqui>
- Diferença do registro: <qual site anterior é o mais próximo e o que muda>
```

## Registro de sites entregues: `registro/identidades.json`
- O verificador **compara sozinho** cada site com o registro: mesmo par de fontes = WARN; paleta parecida (fundo com a mesma luz e acento a menos de 18° de matiz) = WARN; os dois juntos = **FAIL** `identidade-repetida`.
- Na entrega, grave o site: `node scripts/verificar-site.mjs <url> --registrar "<Marca>"`. Durante o trabalho, passe `--projeto "<Marca>"` para ele não se comparar consigo mesmo.
- Reajuste (modo C) de um site da própria marca: mesmo nome em `--projeto`, sem alerta.
- O registro é por máquina (sites deste usuário) e **não vai para o repositório** (`.gitignore`). Quem instala a skill começa sem registro, e ele é criado na primeira entrega com `--registrar`.

## Regras
1. **Paleta nasce da cena**, não do catálogo: depois de aprovar os quadros-chave, tire fundo e acento deles e só então ajuste o contraste com `gerar-paleta.mjs --acento <graus>`.
2. **Fontes fora da lista de padrão de IA** ([anti-cliches.md](anti-cliches.md) §2) e fora do registro.
3. **Um gesto de assinatura** que nenhum outro site do registro tem, presente na carga ou na transição e repetido uma vez no fim (fecho).
4. Estilo da base (`base-estilos/`) entra como ponto de partida: troque pelo menos **acento, fontes e forma** em relação à paleta de origem do estilo.
