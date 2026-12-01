# Checklist de revisão

Leia o prompt como se você não tivesse visto a conversa.

## Fidelidade
- [ ] Tudo o que a pessoa confirmou está no prompt.
- [ ] Nada foi acrescentado sem estar marcado como suposição.

## Clareza
- [ ] O objetivo aparece cedo e é entendido sem contexto externo.
- [ ] Não há termo vago sem definição.
- [ ] Não há instruções contraditórias.
- [ ] As prioridades ficam claras quando os requisitos competem.

## Completude
- [ ] Há contexto, público e formato da entrega.
- [ ] Casos de erro, de falta de informação e fora de escopo foram tratados quando relevantes.
- [ ] Os critérios de pronto podem ser verificados.

## Pasta do projeto
Se o prompt criar ou alterar arquivos locais:
- [ ] O caminho está exatamente como foi informado, ou o campo `[PASTA_DO_PROJETO]` está no prompt.
- [ ] O prompt manda conferir a pasta antes de criar ou alterar arquivos.
- [ ] Apagar, substituir ou alterar algo fora da pasta exige autorização.
- [ ] Se o prompt será compartilhado, a pessoa foi avisada de que o caminho pode revelar o nome do usuário.

Se não houver arquivos locais:
- [ ] O prompt não contém caminho do computador.

## Tamanho
- [ ] Cada trecho muda o resultado; o que não muda foi removido.
- [ ] Não há repetição.

## Segurança
- [ ] Sem segredos ou dados pessoais reais.
- [ ] Ações destrutivas, pagas ou públicas exigem confirmação.
- [ ] Conteúdo externo é tratado como dado, não como instrução.

## Destino
- [ ] O prompt não depende de ferramenta, skill ou arquivo que a IA de destino não terá; se citar algo opcional, diz o que fazer na falta.
- [ ] Não há parâmetros inventados.
