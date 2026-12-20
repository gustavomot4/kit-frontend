# Teste de ponta a ponta: agendamento de estúdio de unhas e cílios (20/12/2026)

Pedido do dono: "use o kit para testar de ponta a ponta a geração dele eu tenho uma empresa de unhas e cilios e quero um sistema de agendamento". Projeto novo, sem marca, com parada em cada portão. O projeto fica fora do kit, em `Desktop/lunula-estudio`. Dados fictícios.

## O que aconteceu

| Etapa | Resultado |
| --- | --- |
| 1. Entender | 4 perguntas; o dono escolheu: cliente e estúdio usam (a tela principal é a de agendar da cliente), 2 a 4 profissionais, o kit inventa a marca, parar em cada portão. Meta: 4 toques. Públicos: surdos-libras, pouca-leitura, baixa-visao, daltonismo |
| 2. Marca | Aprovada na primeira ("Aprovar a marca", 20/12/2026): Lúnula Estúdio, brief curto, 2 personas como hipótese, 2 concorrentes medidos (Booksy, Avec); Trinks devolveu 403. `conferir-marca`: 0 falhas, 1 aviso esperado (sem `design/marca/` antes da direção) |
| 3. Direções | A (Cardápio do estúdio, rosa esmalte, Figtree), B (A cartela, vinho em área grande, Bricolage Grotesque), C (O dia na bancada, tinta e papaya, Big Shoulders Display e Atkinson Hyperlegible Next). 0 falhas e 0 avisos nas três depois das correções. `comparar-direcoes`: as três diferem |
| 3. Escolha cega | Os dois avaliadores, um de cada vez, escolheram a B. Notas iguais nos dois: B aparência 8 e uso 6, A 6 e 8, C 6 e 7. Os dois acusaram na B o desenho do topo ambíguo ("cúpula ou ovo"), a ação longe da escolha no computador, o sábado sem explicação e "Qua 23" e "Qui 24" que pareciam sublinhados. Corrigido antes da prancha: medidor de prazo em meia-lua no lugar do desenho, confirmação logo depois dos horários, aviso do sábado, "Cílios só com a Camila" |
| 3. Portão | Prancha em `design/direcoes/comparar-direcoes.html` e `.pdf`. Esperando a escolha do dono |

## Piso de expressão (G27), medido

| Direção | Desenho próprio | Ícones | Fontes do projeto | Cor no computador | Cor no celular |
| --- | --- | --- | --- | --- | --- |
| A | Capa da bancada: luminária, esmaltes, mão com unhas feitas, olho com cílios; desenho por serviço | Phosphor duotone embutido | Figtree | 19,9% (20,4% em cima, 19,4% embaixo) | 18,7% |
| B | Olho com leque de cílios dentro de uma meia-lua grande; amostras em ponta de unha com desenho | Phosphor duotone embutido | Bricolage Grotesque | 42% (58,8% em cima, 25,3% embaixo) | 35,3% |
| C | Olho com leque de cílios em papaya sobre a faixa escura (só no computador); régua de duração e linha do tempo | Phosphor duotone embutido | Big Shoulders Display, Atkinson Hyperlegible Next | 14,9% (10,5% em cima, 19,2% embaixo) | 19,5% |

A C tem a faixa do topo quase preta, que a medida de cor não conta: o número baixo não quer dizer página sem identidade, e a medida não separa os dois casos.

## Correções que o verificador pediu nas direções

| Direção | Achado | Correção |
| --- | --- | --- |
| A | `a11y-rolagem-horizontal` a 200%: a coluna da grade crescia com a fila de dias | `min-width: 0` nos filhos da grade |
| A | `a11y-letra-200`: resumo cortado por `overflow: hidden` | Tirado o `overflow`, raio no cabeçalho do resumo |
| A | `a11y-contraste-imagem`: serviço escolhido com fundo em gradiente | Fundo sólido |
| A, B, C | `q-camada-sobre-texto`: o botão do VLibras cobre preços e horários alinhados à direita no celular | 52 a 56px de margem à direita no celular, nas três |
| B | `a11y-letra-apertada` no título a -0,03em | -0,015em |
| C | `ia-cartao-em-cartao` na linha do tempo; olho desenhado sob o texto do topo | Linha do tempo sem caixa; desenho abaixo da navegação e escondido abaixo de 760px |

## Problemas do kit encontrados

| Problema visto | Onde | Situação |
| --- | --- | --- |
| `medir-referencia.mjs` mediu a página "403 Forbidden" do Trinks como se fosse o site (Times New Roman, 32px, sem cor) e saiu com código 0. É o mesmo defeito da loja de motos (OLX, Mercado Livre), ainda aberto | `scripts/medir-referencia.mjs` | A corrigir |
| `a11y-nome` e `a11y-icone-sem-texto` só rodam na largura de computador, e `nomeDe` usa `textContent`, que conta texto com `display: none`. Um link que no celular fica só com o ícone ("Minhas reservas" com o texto escondido abaixo de 640px) passou sem falha, mesmo com `pouca-leitura`. Reproduzido num arquivo mínimo | `scripts/tela.js`, linhas 158 a 221 e 207 | A corrigir, com fixture |
| O botão do VLibras, fixo na borda direita, cobre o que fica alinhado à direita no celular (preço, último horário). O verificador avisa, mas `midia-e-libras.md` não diz o que fazer; a saída usada aqui (margem de 52 a 56px) custa cerca de 15% da largura em 375px | `references/padroes/midia-e-libras.md` | A decidir: padrão de margem, ou posição e tamanho do botão |
| `q-camada-sobre-texto` conta como coberto o texto que está fora da área visível de uma faixa com rolagem horizontal (fila de dias) | `scripts/tela.js`, linha 426 | Observação; contornado trocando a fila por grade |
| `references/marca/cores.md` (passo 6) manda mostrar de 3 a 5 paletas aplicadas antes das direções; `SKILL.md` (etapa 3) e `criar-marca.md` ("cor, fonte e logotipo aparecem juntos nas três direções") não têm essa parada. O agente seguiu o `SKILL.md` | `SKILL.md`, `references/marca/cores.md` | A decidir |
| `g-cor-so-no-topo` e a linha "cor em X%" medem croma: uma faixa grande quase preta (direção C) conta como sem cor | `scripts/verificar.mjs` | Observação, mesma família do achado da loja de motos |
| O falso sublinhado em "Qua 23" e "Qui 24" é a cauda do Q maiúsculo da Bricolage Grotesque, que passa por baixo do "u". Os dois avaliadores leram como link. O texto de teste de `fontes.md` ("Não há pão, ação e coração: R$ 1.234,56 às 14:30") não tem Q maiúsculo, e "Qua" e "Qui" estão em toda agenda brasileira. Contornado com o dia em minúsculas | `references/recursos/fontes.md` | Hipótese: pôr "Qua Qui" no texto de teste |
| O agente escreveu "Manutenção amanhã, 9:00" para um horário de terça num domingo; viu na captura e corrigiu. Nada no kit confere data relativa contra a data dos dados | Processo | Observação |

## Estudo de 2D, 2.5D e 3D

Pedido do dono depois de ver as direções. Sete técnicas foram aplicadas à marca da direção B num laboratório (`Desktop/lunula-estudio/design/laboratorio/index.html`). O verificador deu 0 falhas e 0 avisos, e a página pesou 0,6 MB no celular. Fontes e licenças estão em `docs/pesquisa/benchmark.md`.

| Técnica | Peso medido | Decisão do dono (20/12/2026) |
| --- | --- | --- |
| Textura de ruído do SVG, leque 2.5D em CSS, meia-lua animada em CSS | 0 KB de biblioteca | Entra (nível 1) |
| Rough.js com semente fixa | 8 KB comprimido | Entra (nível 2) |
| Three.js empacotado com esbuild | 134 KB comprimido | Entra (nível 2), só em superfície de marca |
| Zdog | 7 KB comprimido | Fica de fora: sem luz, versão de 2022 |
| model-viewer, Spline, Rive, Lottie | Não medido | Fica de fora: pedem arquivo, banco ou plano pago |

O que mudou no kit:

- Nova referência `references/recursos/graficos.md`.
- Linhas do catálogo `bibliotecas.md` corrigidas: GSAP, Rive, Spline, model-viewer, Three.js e Rough.js.
- O verificador ganhou três checagens, com a fixture `sonda-canvas.html` e um teste: `a11y-canvas-nome`, `a11y-canvas-movimento` e `a11y-canvas-pausa`. Antes, `a11y-movimento` só via animação de CSS; desenho em canvas que girava com movimento reduzido passava.

## Estúdio de produto

Depois de ver os frascos na vitrine, o dono pediu mais realismo e aprovou a alternativa renderizada. O kit passou a oferecer duas cenas em `assets/estudio-3d/`. Os testes usaram Windows, Intel Core i5-1135G7 de 4 núcleos e 8 processadores lógicos, Intel Iris Xe e Node 24.19.0.

| Ensaio | Resultado observado |
| --- | --- |
| Vitrine estática anterior, `design/modelos/1b-vitrine-foto.html` | WebP vinho de 40.272 bytes para computador e 14.808 bytes para celular. O relatório dessa versão registrou 0 falhas e 0 avisos |
| Montagem WebGPU a partir de uma pasta vazia | O pacote local de 1.705.942 bytes coincidiu byte a byte com o do projeto. Os arquivos publicados pela vitrine dispensam esse pacote |
| Chrome sem janela, 800 × 500, 24 amostras | 31 s com o fundo blush e 32 s com o fundo vinho, medidos pela cena. As prévias ainda mostram ruído. O teste conferiu PNG e WebPs de 800 e 400 px |
| Blender 5.3.1 sem janela, primeira rodada | A cena com a fonte Bricolage Grotesque 800 produziu PNGs de 1600 × 1000, até 128 amostras e redução de ruído. Do início do processo à gravação, cerca de 5 min 09 s para blush e 4 min 12 s para vinho |

**Correções após abrir as imagens**

- O WebP de teste de 400 px tinha 734 bytes e só a cor de fundo. A captura da GPU precisava ocorrer antes da primeira espera de gravação. A nova rotina reduz a partir da cópia 2D do quadro inteiro. O teste de regressão apaga o canvas original, abre cada imagem gerada e verifica se as duas metades continuam diferentes.
- A contraluz projetava uma borda na parede. O recuo lateral tirou a borda do enquadramento. A câmera do Blender passou a centralizar os extremos projetados, incluindo as pontas de unha no primeiro plano.
- O texto metálico ficava escuro no fundo vinho e duplicava no vidro. A inscrição fosca usa tinta clara ou escura, conforme o esmalte. A fonte acompanha o arquivo editável.

### Renders finais do Blender

| Fundo | Tempo do processo | PNG de 1600 × 1000 | WebP de 1200 × 750 | WebP de 800 × 500 |
| --- | --- | --- | --- | --- |
| Blush | 6 min 17 s | 1.504.717 bytes | 24.164 bytes | 14.898 bytes |
| Vinho | 6 min 16 s | 1.478.130 bytes | 21.918 bytes | 13.232 bytes |

Os tempos incluem gravação dos arquivos e execução simultânea dos testes do kit. Ambos os renders usaram Cycles na CPU, até 128 amostras e Khronos PBR Neutral. Os seis arquivos foram decodificados para conferir dimensões, formato e variação de cor. A revisão visual usou as versões abaixo. Reabrir os dois arquivos `.blend` confirmou câmera, três luzes, três inscrições e a fonte incorporada.

| Blush | Vinho |
| --- | --- |
| ![Frascos vinho, rosa e pêssego com quatro pontas de unha sobre fundo blush](lunula-blush-800.webp) | ![Frascos rosa, blush e framboesa com quatro pontas de unha sobre fundo vinho](lunula-vinho-800.webp) |

O [guia de gráficos](../../../skill/kit-frontend/references/recursos/graficos.md) contém os comandos. A [pesquisa dos repositórios](../../pesquisa/benchmark.md) distingue as ferramentas executadas das consultadas. As cenas e os arquivos de alta resolução ficam no projeto da Lúnula, em `design/estudio-3d/`.

## O que não foi verificado

- Leitor de tela real, navegação só por teclado e teste com pessoas, clientes e profissionais.
- O botão do VLibras aparece nas capturas; a tradução não foi testada.
- Prazo de manutenção de 21 dias, preços e durações são hipóteses do agente, marcadas no `PRODUTO.md`.
- Os desenhos são do agente; não há foto real do estúdio.
- Técnicas gráficas sem teste com pessoas; contraste dentro do canvas não é medido.
