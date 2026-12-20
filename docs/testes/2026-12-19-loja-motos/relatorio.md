# Teste de ponta a ponta: loja de motos usadas (19/12/2026)

Pedido do dono: "vou testar o kit, faça um site para uma loja de motos da minha quebrada". O caminho é site institucional novo, sem marca, com parada em cada portão. O projeto fica fora do kit, em `Desktop/loja-motos`. Os dados são fictícios.

## O que aconteceu

| Etapa | Resultado |
| --- | --- |
| 1. Entender | 4 perguntas; o dono escolheu: venda de motos usadas, motoboy e entregador, kit inventa tudo, parar em cada portão. Tarefa principal em 2 toques (moto, WhatsApp). Públicos: surdos-libras, pouca-leitura, baixa-visao, daltonismo |
| 2. Marca | Aprovada na primeira: Corre Certo Motos, brief curto, 2 concorrentes medidos (Mobiauto, Chaves na Mão) |
| 3. Direções, rodada 1 | A (Nova oferta), B (Calçada da garagem), C (Saída para o corre). 0 falhas no verificador nas três. Escolha cega: empate, um voto para B e um para C. Reprovadas pelo dono: "o q1ue voce contruiu não parece um site mas sim um desenho uma revisata sei la oq isso não me parece 1 site" |
| 3. Direções, rodada 2 | Refeitas como loja com estoque (cabeçalho, filtro por preço, anúncio com foto, preço, ano e km) e fotos ilustrativas do Unsplash. A (Vitrine do bairro, laranja), B (A garagem, amarelo e preto), C (Placa de saída, verde e amarelo). 0 falhas e 0 avisos nas três; a comparação diz que diferem. Escolha cega: os dois avaliadores escolheram B. O dono não criticou a estrutura, e sim a cor: "sinto que voce não faz a escolha certas das cores" (20/12/2026) |
| 3. Estudo de cor | A mesma tela em 4 paletas, com cor só no cabeçalho, botão, preço e selo. Reprovadas: "não gostei dessas paletas tambem procure estudos de paletas de cores e entenda vamos melhorar isso no kit" (20/12/2026). Virou pesquisa e mudança no kit, abaixo |

## Piso de expressão (G27), medido

| Direção | Desenho próprio | Ícones | Fontes do projeto | Cor no computador | Cor no celular |
| --- | --- | --- | --- | --- | --- |
| A | Motos em SVG com volume, no destaque e em cada oferta | Phosphor duotone embutido | Archivo, Albert Sans | 27% (43% em cima, 11% embaixo) | 19% |
| B | Motos grandes na calçada, placa de preço, fachada | Phosphor duotone embutido | Archivo, Caveat, Atkinson Hyperlegible Next | 70% (77% em cima, 63% embaixo) | 64% |
| C | Estrada com motos, motos na pista em cada saída | Phosphor duotone embutido | Barlow Condensed, Albert Sans | 21% (24% em cima, 18% embaixo) | 30% |

Na C, a primeira versão repetia o defeito do Lastro e da loja de brinquedos: cartões brancos em série depois do destaque. A medida de cor (18% embaixo) não acusou, porque o cinza do asfalto e o branco têm pouco croma dos dois jeitos. O agente só viu na captura da página inteira, e as motos passaram a ficar sobre a pista de asfalto.

## Problemas do kit encontrados

| Problema visto | Onde | Situação |
| --- | --- | --- |
| `medir-referencia.mjs` mede a página de bloqueio como se fosse o site: OLX ("Sorry, you have been blocked", Cloudflare) e Mercado Livre ("Hubo un error accediendo a esta pagina") saíram com fontes e cores e código 0. O iFood foi reconhecido como verificação | `scripts/medir-referencia.mjs` | A corrigir |
| `escolha-cega.mjs` recusa qualquer `ideias.md` que contenha "recomend", inclusive "este arquivo não recomenda nenhuma direção" | `scripts/escolha-cega.mjs`, linha 50 | A corrigir |
| `g-cor-so-no-topo` não pega a página que fica sem cor viva por ser cinza e branca em série: a regra mede croma, e o defeito reprovado é também a composição em cartões brancos | `scripts/verificar.mjs` | Hipótese: medir a fração de cartões claros iguais depois do destaque |
| As três direções deixaram a troca para depois da lista, contra a decisão escrita no `MARCA.md` ("visível sem rolar"). Os dois avaliadores cegos acusaram. O kit não confere se as decisões de "O que isso muda na tela" aparecem na tela | Processo | Corrigido nas três antes da prancha. Hipótese para o kit: lista de conferência do `MARCA.md` antes da escolha cega |

| Na rodada 1 as três direções viraram cartaz e desenho, não site. G24 e G27 empurram para expressão, e nada no kit lembra que a estrutura da página segue o que o público já usa | `references/gosto/perfil.md`, etapa 3 | Lição registrada em `design/correcoes.md` do projeto ("convenção na interação, identidade na expressão"); regra no perfil só se repetir em outro projeto |
| `comparar-direcoes.mjs` mede a semelhança de estrutura em parte pelos nomes de classe: direções que seguem a mesma convenção de site tendem a se parecer no HTML mesmo com composição diferente | `scripts/comparar-direcoes.mjs` | A estudar |
| O verificador não viu a barra de navegação desalinhada da C nem o `footer` do anúncio herdando o estilo do rodapé da página; o agente viu na captura | `scripts/verificar.mjs` | Observação |
| A cor saiu de metáfora de trabalho (colete, baú, placa) e caiu em faixas pouco preferidas: #e8f000 tem matiz 112 em OKLCH, já verde-amarelado, e o texto #1b1c11 saiu preto oliva porque o `paleta.mjs` tingia os neutros com o matiz da semente | `references/marca/cores.md`, `scripts/paleta.mjs` | Corrigido: método de paleta reescrito com base em estudos (ver `docs/pesquisa/benchmark.md`, "Método de paleta"), aviso de faixa de risco e neutros sem oliva no `paleta.mjs`, com teste; regra G28 no perfil |
| O próprio estudo de cor tirou a cor de área grande, contra G05, G24 e G26. O agente leu a reprovação como excesso de cor quando era escolha de cor | Processo | G28 diz que o problema é a cor, não a quantidade |

## O que não foi verificado

- Leitor de tela real, navegação só por teclado e teste com pessoas, motoboys inclusos.
- Leitura no sol: o contraste foi calculado, não testado na rua.
- Os desenhos de moto da rodada 1 eram do agente. Na rodada 2 as fotos são ilustrativas e nenhuma é do modelo anunciado.
- O método novo de paleta ainda não foi aplicado: a próxima rodada de cor do projeto é a prova dele.
