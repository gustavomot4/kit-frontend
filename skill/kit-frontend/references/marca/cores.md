<!-- prompt-unico:inicio -->
# Teoria da cor na interface

Parta do sentimento, da tarefa e dos papéis da cor. Tire o matiz do que o público gosta, não de objeto de obrigação. Use OKLCH: 1 matiz dominante e mais 1 ou 2, luminosidade em gradação; ângulo no círculo só explora. Verde-amarelado, oliva e marrom são faixas de risco. Gere com `scripts/paleta.mjs "#cor"` e decida pela paleta aplicada sobre as fotos. Mantenha cor de ação, superfícies, acentos, foco, situações e séries com funções explícitas e pares de contraste. Registre onde a cor aparece, a relação com as outras e o que ela ajuda a perceber. Teste conjuntos, escala de cinza, texto ampliado e primeira dobra. Nenhuma combinação matemática garante atração nem a mesma reação em todos os públicos.
<!-- prompt-unico:fim -->

## O que a cor faz na mente e na tela

Schloss e Palmer (2011) estudaram a relação entre harmonia, preferência e figura-fundo. Matizes próximos favoreceram a percepção de harmonia nos pares apresentados, enquanto a preferência também dependeu da luminosidade e das características das cores. A pesquisa permite escolher combinações para testar, sem atribuir um sentimento universal a um matiz. [Estudo original](https://link.springer.com/article/10.3758/s13414-010-0027-0).

Palmer e Schloss (2010) mostraram que a preferência média por uma cor acompanha o quanto as pessoas gostam dos objetos ligados a ela: azul de céu limpo e água agrada; marrom e oliva, ligados a sujeira e comida estragada, desagradam. Verde-amarelado ficou no fundo da preferência em todas as versões; amarelo escuro e laranja escuro também. Ver objetos desejáveis de uma cor aumentou o gosto por ela. A amostra é americana, com dado preliminar do Japão: use como alerta, não como lei. [Artigo](https://pmc.ncbi.nlm.nih.gov/articles/PMC2889342).

O'Donovan, Agarwala e Hertzmann (2011) analisaram notas dadas a dezenas de milhares de temas de cinco cores e não acharam evidência de que seguir molde de matiz (complementar, triádico, análogo) gere tema mais bem avaliado. Pesaram mais: 2 ou 3 matizes, nem um só nem muitos; luminosidade em gradação, com bom intervalo entre o mais claro e o mais escuro; tema escuro avaliado pior; cores não parecidas demais entre si. [Artigo](https://www.dgp.toronto.edu/~donovan/color/colorcomp.pdf).

Schloss (2024) mostra que o significado de uma cor depende do contexto e do conjunto mostrado. Tabela de "psicologia das cores" não decide paleta: a paleta aplicada decide. [Revisão](https://doi.org/10.1177/09637214231208189).

Wolfe (2021) descreve a atenção visual como guiada pela meta, sinais do estímulo, experiência e significado da cena. Uma cor isolada pode atrair o olhar, mas o significado e o contexto determinam se merece prioridade. A expressão da marca precisa apoiar a meta do usuário. [Guided Search 6.0](https://doi.org/10.3758/s13423-020-01859-9).

## Construir uma paleta em seis decisões

1. **Intenção.** O que a pessoa deve sentir? O que ela precisa perceber antes de agir? Escreva uma resposta para ambas.
2. **De onde vem o matiz.** Liste objetos que o público gosta, deseja ou de que se orgulha (a moto que sonha ter, o time, o tênis, a roupa de sair, a fachada do bairro em dia de festa) e as marcas que o dono acha bonitas. A cor sai dali, de preferência medida sobre fotos reais desses objetos. Objeto de obrigação (uniforme, colete, multa, placa de trânsito) costuma dar cor que o público aguenta, não cor que ele quer. Com marca existente, a cor dela vem primeiro.
3. **Faixas de risco.** Confira o matiz em OKLCH. Verde-amarelado (matiz entre 112 e 140 com croma alto), amarelo escuro ou oliva e laranja escuro puxando para marrom (matiz de 50 a 112 com luminosidade abaixo de 0,62) estão entre as cores menos preferidas nos estudos. Também confira se a combinação lembra outra coisa para o público, como verde e amarelo lido como bandeira. Use essas faixas só com motivo escrito e prova com o dono. O `paleta.mjs` avisa.
4. **Estrutura.** Um matiz dominante e mais 1 ou 2, distantes o bastante para não parecer erro. Distribua a luminosidade como gradação: fundo claro, cor de marca no meio, texto escuro. Evite página com várias faixas escuras e claras alternadas. Neutros levam no máximo um toque frio ou quente; nunca herdam verde ou amarelo, que vira oliva. Ângulos no círculo (análogo, complementar, triádico) servem para gerar candidatos, não para justificar a escolha.
5. **Papéis.** Escolha para cada cor uma função estável na tela. Gere pares de conteúdo e superfície com contraste. Defina em que contexto e proporção aparecem. Aplique o mesmo raciocínio à imagem e aos ícones.
6. **Prova.** Antes das direções, mostre ao dono de 3 a 5 paletas aplicadas na mesma tela, com as fotos do produto e com a cor na área que o perfil dele pede, e deixe que ele escolha ou misture. Depois compare as versões aplicadas em 1440 e 375 px. Passe a tela à escala de cinza, leia a primeira dobra e confira se os diferentes níveis de atenção continuam claros. Teste situações de erro, sucesso, seleção e dado negativo. A preferência visual do público e a tarefa decidem a combinação.

## Relações cromáticas, só para explorar

| Relação | Em OKLCH | Uso a experimentar |
| --- | --- | --- |
| Monocromática | Matiz constante, luminosidade e croma variam | Hierarquia coerente em um espaço de trabalho com leitura prolongada |
| Análoga | Matizes próximos, aproximadamente ±30° | Continuidade entre marca, superfícies e informações de apoio |
| Complementar | Matizes opostos, aproximadamente 180° | Contraste localizado entre a família principal e um ponto de destaque |
| Complementar dividida | Dois matizes próximos ao complemento, aproximadamente 150° e 210° | Acentos com alguma relação entre si e contraste com a base |
| Triádica | Matizes aproximadamente separados por 120° | Sistema expressivo com funções distintas; experimente uma dominante e acentos menores |

Os ângulos são convenções de exploração cromática. No estudo de O'Donovan e colegas, seguir um desses moldes não elevou a nota dos temas. A cor disponível em sRGB pode exigir redução do croma. Use valores efetivamente renderizados e teste o conjunto. A paleta calculada é ponto de partida do designer.

## Mapa de papéis

| Papel | Exemplo de aplicação | Como validar |
| --- | --- | --- |
| Superfície, superfície elevada, texto de apoio | Área de leitura prolongada, grupos e separação | Leitura confortável, sem dar o mesmo peso a seções diferentes |
| Marca e primária | Elemento reconhecível, ação principal, seleção importante | A pessoa encontra o início e sabe o que pode fazer |
| Secundária | Ações de apoio, informação contextual, superfícies identificáveis | Não compete com o conteúdo dominante |
| Terciária, quando pertinente | Destaque pequeno que muda interpretação | Presença localizada e compatível com os estados |
| Semântica e foco | Erro, sucesso, aviso, informação, anel de foco | Texto e forma acompanham a cor, contraste contra o fundo |
| Séries de gráfico | Categoria, sequência ou fluxo | Significado estável, rótulos e contraste entre marcas |

O modelo de papéis vem do Material 3 ([documentação Android](https://developer.android.com/codelabs/jetpack-compose-theming)). As decisões de gráfico também seguem a classificação do [IBM Carbon](https://www.carbondesignsystem.com/building-blocks/data-visualization/color-palettes). A paleta de uma marca pode ter mais cores do que uma tela precisa. Use proporções a partir da importância, sem impor 60/30/10 ou outra divisão fixa.

## Escala de cada cor

Cada cor da marca vira uma escala de tons fixos, com papel por degrau, no modelo do [Radix Colors](https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale): fundos de página, fundo de componente e seus estados, bordas, a cor sólida e o hover dela, texto fraco e texto forte. Amarelo, âmbar e lima pedem texto escuro sobre a cor sólida. Os neutros fazem a maior parte da tela: 8 a 10 degraus, sem preto puro, como sugere o [Refactoring UI](https://refactoringui.com/previews/building-your-color-palette). Escreva os tons no `DESIGN.md` e ajuste a olho na tela; não gere tom na hora com função de clarear ou escurecer.

## Cores vivas com coerência

O acento pode ser intenso quando aparece contra um fundo de menor croma. Use uma família para as grandes superfícies e repita sinais relacionados em seleção, pequenos detalhes, ilustração e gráficos. Um segundo matiz pode ajudar a indicar uma relação ou uma diferença; sua aplicação precisa estar definida. Se cada cartão tiver uma cor de igual intensidade, o olhar perde a hierarquia. A explicação de contraste em contexto é discutida pelo [NN/G](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/).

Exemplo hipotético de caixa: verde-azulado é a família principal e se repete na navegação, no saldo e em uma curva. Âmbar é usado na indicação de próximo vencimento quando o prazo exige atenção. Verde e vermelho semânticos levam rótulo, sinal e ícone. A projeção é apresentada como evolução do saldo, com a mesma família tonal. Um pagamento rotineiro não precisa de um bloco laranja enorme. A decisão vem da data, da situação e do impacto sobre o saldo.

Registre a relação escolhida, os papéis e pares no `DESIGN.md`, inclusive o que varia entre superfícies, estados e temas. Confira o resultado com a pessoa que vai usar.
