# Teste do kit — Lastro

19/12/2026. Protótipo fictício de um sistema financeiro para pequenas empresas. Marca aprovada pelo dono e fluxo de aprovação explícito. As propostas são estáticas e a implementação das demais telas depende da escolha visual e da aprovação da tela-modelo.

## Primeira rodada

As três direções passaram na comparação e não tiveram falhas no verificador. A direção B manteve um aviso de fonte de sistema, justificado. Dois avaliadores independentes escolheram A por priorizar saldo e vencimentos. O dono reprovou todas, dando nota 5 à aparência e pedindo cores vivas, desenhos, imagens, ícones e bibliotecas. O registro está em [correções](design/correcoes.md). A [prancha inicial](design/comparar-direcoes.html) preserva a evidência.

O primeiro conceito foi registrado antes da medição. A ficha de ideias completa da primeira rodada foi consolidada após os primeiros HTMLs, em vez de antes. Na segunda rodada ela foi escrita antes dos novos HTMLs.

## Segunda rodada

Três composições novas com as mesmas informações financeiras, ilustrações próprias geradas, cores intensas, Phosphor Icons e fontes abertas locais. [Ideias](design/rodada-2/ideias.md) e [mídia](design/rodada-2/midia.md) registram as decisões e fontes.

| Direção | Falhas | Avisos | Aparência pelos avaliadores | Facilidade pelos avaliadores |
| --- | ---: | ---: | ---: | ---: |
| Em equilíbrio | 0 | 0 | 7/10 | 9/10 |
| Agenda em movimento | 0 | 0 | 8/10 | 8/10 |
| Caixa à frente | 0 | 0 | 8,5/10 | 8/10 |

Os dois avaliadores escolheram A com margem leve por manter saldo e próximo compromisso na primeira dobra móvel. Os dois julgaram C mais autoral visualmente. As [críticas do primeiro avaliador](design/rodada-2/escolha-1.md) e as [críticas do segundo](design/rodada-2/escolha-2.md) distinguem estética e tarefa. O julgamento é de agentes e ainda depende da aprovação do dono.

As medidas cobriram 1440 × 900, 768 × 1024, 375 × 812, 369 × 670 e 320 × 256, incluindo aumento de fonte, espaçamento, foco, alto contraste e dados extremos (14 a 16 amostras conforme o tamanho em cada direção). A leitura visual incluiu as páginas inteiras, escala de cinza e alto contraste. Foi conferida também a árvore de acessibilidade gerada pelo navegador. O contraste das barras dos gráficos foi corrigido manualmente antes da prancha final. Não houve teste com pessoas, leitor de tela real, teclado virtual de aparelho físico ou jornada de registro, porque as propostas não implementam as ações de negócio. A prova de interação entra na tela-modelo.

## Aprendizado incorporado ao kit

- Nova preferência documentada em G24 com frase e data. A ficha de criatividade, o modelo de ideias e o roteiro da skill passam a orientar o sentimento visual, a proporção de cor e os recursos gráficos nas telas de trabalho.
- A escolha cega passou a pedir uma nota explícita de aparência, separada da facilidade de uso, e a usar ambas na escolha.
- O verificador confundia SVGs decorativos do cabeçalho com logotipos. A checagem foi corrigida e ganhou caso de regressão em `sonda-marca-e-site.html` e `testar.mjs`.
- O nome de uma captura de visão embaçada produzida pelo verificador possui maiúscula incompatível com a validação do repositório. Nos artefatos deste teste ele foi normalizado, com o respectivo link atualizado. O script de geração foi preservado.

## Terceira rodada

[Comparação visual](design/comparar-rodada-3.html) · [PDF](design/comparar-rodada-3.pdf) · [Protótipos lado a lado](design/lado-a-lado.html) · [Ideias](design/rodada-3/ideias.md) · [Recursos visuais](design/rodada-3/midia.md)

O segundo retorno do dono pedia coordenação de cores, clareza e adaptação ao público. A [pesquisa](../../pesquisa/benchmark.md) reúne estudos de percepção, atenção, agrupamento, memória, leitura de gráficos e compreensão de ícones, além de documentação de produtos financeiros. A hipótese do teste é que uma pessoa que administra um estúdio pequeno precisa descobrir rapidamente quanto tem disponível, quando será a próxima saída e o que ela muda no caixa.

| Proposta | Decisão visual | O que ela ajuda a responder |
| --- | --- | --- |
| [A — Pulso do caixa](design/rodada-3/a-pulso.html) | Gravura de cédula, campo verde-petróleo, projeção tracejada em matiz vizinho e âmbar compartilhado pelo aluguel e pelo mínimo | Quando o caixa ficará mais baixo? |
| [B — Próximos compromissos](design/rodada-3/b-compromissos.html) | O azul agrupa a agenda, o dourado complementar assinala o prazo e cada semana termina com o saldo previsto | Quanto sobrará depois dos compromissos de cada semana? |
| [C — Conta que fecha](design/rodada-3/c-conta-que-fecha.html) | Amora no saldo disponível, rosa na projeção e livro-caixa ilustrado junto das parcelas do cálculo | Como os valores em aberto mudam o saldo de hoje até o fim do mês? |

Os mesmos dados fictícios serviram às três hipóteses. Acrescentamos o pagamento de R$ 4.000,00 à equipe de produção em 30/12 para detalhar todo o montante em aberto. Os R$ 42.680,50 disponíveis, somados aos R$ 12.400,00 a receber e descontados os R$ 8.730,00 a pagar, resultam em R$ 46.350,50 previstos no fim do mês. O menor saldo projetado é R$ 39.430,50 após o aluguel de 21/12. O demonstrativo é estático.

### Revisão às cegas

Dois agentes examinaram versões iniciais desta rodada. Os [primeiros apontamentos](design/rodada-3/antes-dos-ajustes/escolha-1.md) e a [segunda leitura](design/rodada-3/antes-dos-ajustes/escolha-2.md) levaram a melhorar a gravura, a data e a legibilidade do gráfico de A, acrescentar fechamentos semanais em B e transferir a cor mais intensa da previsão para o disponível em C. O extrato ficou mais curto nas três versões móveis.

Dois agentes novos avaliaram independentemente as capturas finais, um por vez, primeiro sem o brief e depois com o contexto da marca. Ambos escolheram A com margem clara. A [primeira avaliação](design/rodada-3/escolha-1.md) e a [segunda](design/rodada-3/escolha-2.md) deram 9/10 para a aparência de A, 6/10 para B e 9/10 e 8/10 para C. São opiniões sobre imagens, sem medição de desempenho com usuários reais.

Em A, a projeção exige rolagem no celular. Os dois avaliadores aproximariam o atalho de movimentações do resumo mensal. B oferece estimativas semanais, mas o primeiro total fica parcialmente atrás da navegação na abertura do celular. Em C, a separação entre a data e o valor do aluguel no computador dificulta a leitura conjunta. Esses pontos ficam para a tela-modelo conforme a escolha do dono.

### Verificação final das direções

- Três composições distintas no comparador. Nenhuma falha ou aviso nas três verificações com o perfil do produto, celular curto e dados extremos. Cada tamanho teve 18 ou 19 amostras de texto alongado.
- Os dois dados prioritários ficaram visíveis em 1440 × 900, 768 × 1024, 375 × 812 e 369 × 670. A simulação de zoom em 320 × 256 requer rolagem. As capturas de página inteira, a estrutura de acessibilidade e as simulações de contraste e visão foram revisadas para [A](design/verificacao-rodada-3/a-pulso/prancha.html), [B](design/verificacao-rodada-3/b-compromissos/prancha.html) e [C](design/verificacao-rodada-3/c-conta-que-fecha/prancha.html).
- Na direção A, o detalhamento de valores abriu com Enter, mostrou as seis linhas e fechou com Espaço mantendo o foco. A operação de registro de lançamento ainda não existe nesta etapa. Faltam testes com pessoas do público, leitor de tela real e teclado virtual em aparelho físico.

### O que mudou no kit

- A preferência G25 orienta a ordem de atenção, as relações de cor e a ajuda contextual. A ficha de produto registra o público, sua familiaridade e o risco de erro. As fichas de ideias e de design conectam os sinais visuais a essas necessidades.
- O gerador de paletas aceita cinco harmonias opcionais em OKLCH. Os testes cobrem as cinco em temas claro, escuro e de alto contraste. O ensaio adicional de 48 combinações de sementes, temas e relações passou no cálculo dos pares. A avaliação de beleza continua visual.
- O verificador contava um ancestral com `display: contents` e `overflow: hidden` como uma caixa de altura zero. O saldo da proposta B aparecia na captura, mas era informado como fora da tela. A correção foi coberta em `primeira-tarefa.html` e `testar.mjs`.
- A prancha agora começa com as primeiras telas de celular lado a lado e links para cada proposta. O PDF foi conferido nas sete páginas. A distribuição compacta conserva os pontos essenciais de gosto e bibliotecas dentro do limite já existente.

### Resultado técnico

O empacotamento gerou os estilos e o prompt de aproximadamente 31 mil tokens. A validação conferiu 5 PRDs e 131 arquivos Markdown. A suíte passou em 58 de 58 testes, sem saltos. Os testes específicos de capa e de limite do prompt também passaram separadamente. Uma conferência adicional recalculou, em centavos, os cinco compromissos, os saldos intermediários e as diferenças. Os valores coincidem com a tabela e com a escala do gráfico. Os links internos e as 15 imagens incorporadas à prancha foram conferidos.

## Quarta rodada

A marca Lastro está aprovada e a direção visual aguarda o dono. O [comparativo rápido](design/lado-a-lado-4.html) abre os três protótipos. A [prancha em HTML](design/comparar-rodada-4.html) e o [PDF](design/comparar-rodada-4.pdf) comparam a abertura e as páginas inteiras em computador e celular.

### O que mudou no kit

A [orientação de identidade durante o uso](../../../skill/kit-frontend/references/marca/identidade-no-uso.md) pede que se observe a tela sem o logotipo e sem o bloco de maior destaque. A ficha de ideias inclui o que se reconhece ao rolar. A avaliação às cegas separa aparência e uso, pede exemplos de traços atuais ou datados e examina a identidade que persiste ao rolar. A preferência do dono está registrada como G26. Os [estudos de referência](../../pesquisa/benchmark.md), as [decisões de composição](design/rodada-4/ideias.md) e a [origem dos recursos](design/rodada-4/midia.md) documentam a passagem para a interface.

- **Maré.** O azul une navegação, saldo e barco de papel. As ondas dão lugar aos degraus do gráfico, com a mesma cor amarela no aluguel e no mínimo previsto. Há detalhe por dia para conferir os valores.
- **Chave do dia.** O saldo e o aluguel ocupam uma coluna contínua. O bilhete mostra que dos R$ 42.680,50 de hoje devem sobrar R$ 39.430,50 após o pagamento de R$ 3.250,00. A previsão do fim do mês fica com as demais datas. O verde reaparece na previsão, nas entradas e na seleção.
- **Estúdio.** A cor da fachada volta na navegação, nas datas e no recibo do fechamento. No computador, a agenda liga os cinco dias em uma linha. No celular, o aluguel abre a sequência e as demais datas se distribuem em pares.

### Presença de cor nas capturas

| Rodada e proposta | Computador | Celular | Metade inferior do celular |
| --- | ---: | ---: | ---: |
| 3 · Pulso do caixa | 13,0% | 20,3% | 0,1% |
| 3 · Próximos compromissos | 2,8% | 5,5% | 2,0% |
| 3 · Conta que fecha | 7,9% | 18,7% | 2,3% |
| 4 · Maré | 41,3% | 40,2% | 5,7% |
| 4 · Chave do dia | 26,2% | 38,8% | 13,2% |
| 4 · Estúdio | 30,6% | 31,3% | 25,5% |

A medida exploratória conta a fração de pixels com croma de pelo menos 0,08 em OKLab, após conversão de sRGB. As duas primeiras colunas usam a abertura em PNG a 1440 × 900 e 375 × 812. A última usa a metade de baixo de cada JPEG da página móvel inteira, sem a barra fixa. Escolhi o limite apenas para esta comparação. A cobertura inclui ilustrações e sinais funcionais, varia com a altura da página e não mede beleza ou reconhecimento da marca. Na primeira versão de Chave do dia, o trecho inferior marcou 0,8%. A diferença entre o alto e o fim da tela motivou o reforço da previsão e dos ícones.

### Avaliação e limites

Os dois agentes de IA viram as capturas anonimizadas separadamente e escolheram Chave do dia. O [primeiro](design/rodada-4/escolha-1.md) apontou vantagem pequena sobre Estúdio. O [segundo](design/rodada-4/escolha-2.md) viu vantagem clara. Ambos identificaram o saldo após o aluguel de imediato. No computador ainda vale testar se a pessoa percebe que o dia 21 à esquerda antecede a lista da direita. Em Maré, o barco disputa atenção com o saldo. Em Estúdio, a quebra de nomes nas duas colunas móveis afeta a leitura das datas.

Os votos correspondem às capturas guardadas na pasta da avaliação. A prancha final já inclui pequenos ajustes posteriores de cor no extrato e na previsão, no espaçamento, no alinhamento e no fundo da navegação de Maré. O comparador encontrou de 19% a 23% de composição comum entre pares, com variação de tipografia e cor em todos.

O verificador registrou zero falhas e zero avisos nas três opções em cinco tamanhos, com 12 textos alongados em cada tamanho. Nas quatro janelas comuns, o saldo e a primeira conta aparecem ao abrir. Com zoom a 320 × 256 é necessário rolar. Outra conferência em 15 janelas de 320 × 640 a 1440 × 900 por direção encontrou as prioridades na área útil e nenhuma rolagem lateral. Em Maré, Enter abriu as seis linhas da previsão diária e a barra de espaço fechou o detalhe mantendo o foco. Foram revisadas as páginas completas, as simulações de visão e contraste e as sete páginas do PDF. O fluxo é um protótipo estático com dados fictícios e sem operações financeiras. Não houve teste com pessoas ou leitor de tela real.
