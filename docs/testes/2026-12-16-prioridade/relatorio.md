# Revisão de prioridade no kit 3.5.0

16/12/2026 · Windows, Node 24.19.0, Chrome em modo sem interface

A revisão do 1Extra mostrou que um cabeçalho pequeno e muito espaço disponível ainda permitem uma tela inteira de filtros. A ficha [A tarefa na primeira tela](../../../skill/kit-frontend/references/padroes/primeira-tarefa.md) descreve a observação e seus limites. Os exemplos usam dados fictícios. Os arquivos anteriores em edição no kit foram preservados.

## Reprodução

Na raiz do kit, rode o comando a seguir. A pasta de saída fica fora do código do kit.

```bash
node bin/kit.mjs verificar skill/kit-frontend/assets/exemplos/primeira-tarefa.html "skill/kit-frontend/assets/exemplos/primeira-tarefa.html?aula" "skill/kit-frontend/assets/exemplos/primeira-tarefa.html?conversa" --celular-curto --design docs/testes/2026-12-16-prioridade/design.md --saida ../verificacao-oficina
```

Em cada estado, o verificador registrou zero falhas e zero avisos nas cinco janelas com a justificativa de fonte do exemplo. O HTML conferido teve o mesmo SHA-256 da versão final no kit. As posições abaixo indicam a distância vertical em pixels desde o topo da janela até o início do alvo.

| Alvo | PC 1440 × 900 | Celular 375 × 812 | Celular 369 × 670 |
| --- | ---: | ---: | ---: |
| Primeiro resultado | 265 | 143 | 143 |
| Índice de aulas | 244 | 184 | 184 |
| Campo da conversa | 816 | 725 | 583 |

Em 320 × 256, o campo de mensagem começa em 363 px e exige rolagem. O relatório preserva essa informação e dispensa o alerta de prioridade em janelas de até 480 px de altura, em que o kit recomenda deixar as barras rolarem. A avaliação automática não comprova conformidade nem substitui uso com leitor de tela, teclado virtual de aparelho físico ou pessoas.

## Ensaios

- A tela de controle continuou sem avisos. Na [página de regressão](../../../ferramentas/fixtures/primeira-tarefa.html), o primeiro resultado começa em 650 px. Em 369 × 670 sobram só 20 px. A checagem avisou apenas nessa janela. Também foram medidos o campo após as etapas, a composição encoberta, o índice dentro de um contêiner com rolagem e o caso sem tarefa inferida.
- No [exemplo da oficina](../../../skill/kit-frontend/assets/exemplos/primeira-tarefa.html), testei busca sem acento, seleção e cancelamento com Escape, filtro conservado ao mudar de largura, troca de aula com índice fechado e foco ao retornar ao catálogo.
- Na conversa local, o primeiro envio simulado com falha conservou texto e dica. O sucesso recolheu a dica e o envio seguinte respeitou a reabertura manual. O rascunho permaneceu ao sair e voltar. Em 320 × 568, 369 × 670, 375 × 812, 768 × 1024 e 1440 × 900, a escrita ficou visível sem rolagem horizontal. A demonstração usa apenas uma conversa em memória.

## Verificação do repositório

- `node bin/kit.mjs empacotar` gerou a distribuição da versão 3.5.0. O prompt único ficou com menos de 32 mil tokens segundo a estimativa do kit. As fichas instaladas mantêm os exemplos de mercado completos.
- `node ferramentas/validar.mjs` aprovou os PRDs e a documentação. O validador da skill também passou.
- `node ferramentas/testar.mjs` passou nos 57 testes, sem falhas ou casos pulados. A execução começou durante a revisão do exemplo e terminou após a regeneração do prompt. A versão final do HTML também passou pelas conferências de interação acima.
- O kit foi atualizado no repositório de origem. Nenhum projeto consumidor ou instalação global foi atualizado.
