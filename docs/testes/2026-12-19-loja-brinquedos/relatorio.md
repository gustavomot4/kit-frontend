# Teste de ponta a ponta: loja de brinquedos (19/12/2026)

Pedido do dono: "eu quero testar o kit de ponta a ponta me gere uma tela para uma loja infatil de brinquedos". O caminho foi site institucional novo, sem marca, com parada em cada portão. O projeto fica fora do kit, em `Desktop/loja-brinquedos`. Os dados são fictícios.

## O que aconteceu

| Etapa | Resultado |
| --- | --- |
| 1. Entender | `PRODUTO.md` com tarefa principal de 3 cliques (idade, brinquedo, WhatsApp). Públicos: surdos-libras, pouca-leitura, idosos, baixa-visão, daltonismo |
| 2. Marca | O dono aprovou na primeira: Peão da Esquina, brief curto, 2 concorrentes medidos |
| 3. Direções, rodada 1 | O dono reprovou as três: "não gostei de nenhuma estão muito ruins voce usou o kit mesmo?" |
| 3. Direções, rodada 2 | Os dois avaliadores cegos escolheram a A (Vitrine da esquina). Ainda falta a escolha do dono |

O dono, depois da rodada 2: "esse teste era pra melhorar o kit parece que os agentes não estão usando ele da maneira corrreta tambem arrume os bugs".

## Por que a rodada 1 falhou

O agente leu G24 a G26 e citou as regras no `ideias.md`, mas a tela repetiu o que o Lastro já tinha reprovado:

- cor só no primeiro bloco;
- cartões brancos depois do destaque;
- desenhos pequenos e chapados;
- fontes de fora do projeto e nenhum ícone de biblioteca.

O kit pedia tudo isso em prosa e nada conferia se foi feito. A rodada 2 aplicou as lições do Lastro: ilustrações próprias com volume, Phosphor duotone embutido, WOFF2 local e cor medida até o fim. A presença de cor no computador subiu de 4% a 14% para 17% a 80%.

## Mudanças no kit

| Problema visto | Mudança |
| --- | --- |
| Regra lida e não aplicada | G27 em `perfil.md`, com as duas frases do dono. A etapa 3 da `SKILL.md` ganhou um piso de expressão que a tela precisa provar antes do comparador |
| Avaliadores cegos apontaram "vira catálogo genérico" na escolhida, e isso ia ao dono sem correção | A etapa 3 manda corrigir antes de mostrar quando os dois apontam o mesmo defeito |
| Cor só no topo passava sem aviso | `verificar.mjs` mede a presença de cor (croma OKLab ≥ 0,08) na página inteira, em cima e embaixo, e mostra a linha "cor em X%". Novo aviso `g-cor-so-no-topo` no celular |
| `a11y-icone-sem-texto` (falha) e `a11y-toque` acusavam o botão do VLibras, que o próprio kit exige | O VLibras 7.12.3 cria `#vlibras-access` em vez de `[vw]`. `tela.js` reconhece as duas estruturas e não cobra do projeto o botão do governo. Registrado em `midia-e-libras.md` |
| `a11y-contraste-imagem` não dizia quais textos | O aviso traz exemplos e diz como marcar o bloco conferido |
| Ícone por `mask-image: url()` some em `file://` e virava `a11y-so-cor` | Máscara conta como forma própria. Novo aviso `q-icone-mascara` quando a página abre como arquivo. `bibliotecas.md` recomenda SVG embutido |
| `conferir-marca.mjs` cobrava `logo-positivo.svg` na etapa 2 só porque `design/marca/opcoes.md` existia | Notas `.md` e `.txt` não começam o kit de identidade |
| `medir-referencia.mjs` sem `--saida`, rodado do kit, gravava capturas dentro do kit | Recusa com saída 2 e diz para rodar da pasta do projeto |
| `paleta.mjs --harmonia` dava secundária e terciária escuras e apagadas, contra G24 | Novos `secondary-vivo` e `tertiary-vivo`, com o croma da semente e texto `on-*-vivo` verificado. O alto contraste fica sem eles |

Cada checagem nova ou mudada tem caso em `ferramentas/testar.mjs`. A fixture nova é `ferramentas/fixtures/sonda-terceiros-e-cor.html`.

## O que não foi verificado

- Leitor de tela real, navegação só por teclado e teste com pessoas.
- O limite do `g-cor-so-no-topo` (metade de baixo abaixo de 4% e de um quarto da metade de cima) veio de duas medições: Lastro e esta loja. Pode precisar de ajuste.
- Tons pastel abaixo de 0,08 de croma não contam como cor, mesmo quando dão identidade. A faixa colorida da direção C marcou 4,6% embaixo por isso.
