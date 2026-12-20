<!-- prompt-unico:inicio -->
# Teoria da cor na interface

Parta do sentimento, da tarefa e dos papéis da cor. Use OKLCH para relacionar luminosidade, croma e matiz. Uma família tonal cria continuidade; matizes vizinhos, complementares ou divididos são hipóteses para a composição. Gere opções com `scripts/paleta.mjs "#cor" --harmonia analoga` e decida olhando a aplicação real. Mantenha cor de ação, superfícies, acentos, foco, situações e séries com funções explícitas e pares de contraste. Registre onde a cor aparece, a relação com as outras e o que ela ajuda a perceber. Teste conjuntos, escala de cinza, texto ampliado e primeira dobra. Nenhuma combinação matemática garante atração nem a mesma reação em todos os públicos.
<!-- prompt-unico:fim -->

## O que a cor faz na mente e na tela

Schloss e Palmer (2011) estudaram a relação entre harmonia, preferência e figura-fundo. Matizes próximos favoreceram a percepção de harmonia nos pares apresentados, enquanto a preferência também dependeu da luminosidade e das características das cores. A pesquisa permite escolher combinações para testar, sem atribuir um sentimento universal a um matiz. [Estudo original](https://link.springer.com/article/10.3758/s13414-010-0027-0).

Wolfe (2021) descreve a atenção visual como guiada pela meta, sinais do estímulo, experiência e significado da cena. Uma cor isolada pode atrair o olhar, mas o significado e o contexto determinam se merece prioridade. A expressão da marca precisa apoiar a meta do usuário. [Guided Search 6.0](https://doi.org/10.3758/s13423-020-01859-9).

## Construir uma paleta em cinco decisões

1. **Intenção.** O que a pessoa deve sentir? O que ela precisa perceber antes de agir? Escreva uma resposta para ambas.
2. **Matiz de marca.** Parta do mundo do produto e dos sinais que o público conhece. Escolha um matiz dominante. Separe as cores que o produto precisa para alertas e dados.
3. **Relações.** Escolha uma relação cromática para testar. Use a luminosidade e o croma para estabelecer diferenças internas. Mantenha o contraste de matiz como sinal localizado quando houver uma razão para chamar atenção.
4. **Papéis.** Escolha para cada cor uma função estável na tela. Gere pares de conteúdo e superfície com contraste. Defina em que contexto e proporção aparecem. Aplique o mesmo raciocínio à imagem e aos ícones.
5. **Prova.** Compare as versões aplicadas em 1440 e 375 px. Passe a tela à escala de cinza, leia a primeira dobra e confira se os diferentes níveis de atenção continuam claros. Teste situações de erro, sucesso, seleção e dado negativo. A preferência visual do público e a tarefa decidem a combinação.

## Relações cromáticas para experimentar

| Relação | Em OKLCH | Uso a experimentar |
| --- | --- | --- |
| Monocromática | Matiz constante, luminosidade e croma variam | Hierarquia coerente em um espaço de trabalho com leitura prolongada |
| Análoga | Matizes próximos, aproximadamente ±30° | Continuidade entre marca, superfícies e informações de apoio |
| Complementar | Matizes opostos, aproximadamente 180° | Contraste localizado entre a família principal e um ponto de destaque |
| Complementar dividida | Dois matizes próximos ao complemento, aproximadamente 150° e 210° | Acentos com alguma relação entre si e contraste com a base |
| Triádica | Matizes aproximadamente separados por 120° | Sistema expressivo com funções distintas; experimente uma dominante e acentos menores |

Os ângulos são convenções de exploração cromática, sem caráter de regra de percepção. A cor disponível em sRGB pode exigir redução do croma. Use valores efetivamente renderizados e teste o conjunto. A paleta calculada é ponto de partida do designer.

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

## Cores vivas com coerência

O acento pode ser intenso quando aparece contra um fundo de menor croma. Use uma família para as grandes superfícies e repita sinais relacionados em seleção, pequenos detalhes, ilustração e gráficos. Um segundo matiz pode ajudar a indicar uma relação ou uma diferença; sua aplicação precisa estar definida. Se cada cartão tiver uma cor de igual intensidade, o olhar perde a hierarquia. A explicação de contraste em contexto é discutida pelo [NN/G](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/).

Exemplo hipotético de caixa: verde-azulado é a família principal e se repete na navegação, no saldo e em uma curva. Âmbar é usado na indicação de próximo vencimento quando o prazo exige atenção. Verde e vermelho semânticos levam rótulo, sinal e ícone. A projeção é apresentada como evolução do saldo, com a mesma família tonal. Um pagamento rotineiro não precisa de um bloco laranja enorme. A decisão vem da data, da situação e do impacto sobre o saldo.

Registre a relação escolhida, os papéis e pares no `DESIGN.md`, inclusive o que varia entre superfícies, estados e temas. Confira o resultado com a pessoa que vai usar.
