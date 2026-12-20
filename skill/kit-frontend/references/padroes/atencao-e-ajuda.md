<!-- prompt-unico:inicio -->
# Atenção, reconhecimento e ajuda contextual

Antes de desenhar, registre quem usa, conhecimento do domínio, frequência, aparelho, risco e a tarefa que precisa concluir. Planeje o que a pessoa vê primeiro, identifica a seguir e aciona. Use hierarquia de cor, escala, peso, espaço e agrupamento em conjunto. Rótulos e ícones familiares eliminam adivinhação; preserve contexto, memória e estado. Ajuda curta no ponto de dúvida, com `aria-describedby` quando associada a campos. Informações essenciais visíveis; tooltip só para apoio com teclado/toque quando apropriado. Detalhe e ações avançadas sob demanda. Valide pelo percurso e pela interpretação dos ícones com gente do público quando possível.
<!-- prompt-unico:fim -->

## Antes da aparência

Para cada fluxo, escreva a resposta que o usuário procura, sua primeira ação provável e o que ele precisa saber antes de decidir. Registre também o que já conhece. Um dono de pequena empresa que consulta o caixa entre tarefas precisa de uma visão diferente de um contador que confere dezenas de registros. As duas hipóteses mudam densidade, termos, atalhos, ajuda e posição do detalhe. Consulte `references/qualidade/publicos.md`.

| Situação | Prioridade da interface |
| --- | --- |
| Primeira vez, domínio desconhecido | Rótulos explícitos, exemplo próximo do campo, estado inicial que orienta uma ação |
| Uso frequente, fluxo conhecido | Destinos e ações estáveis, menos instruções repetidas, filtros preservados, atalhos opcionais |
| Tarefa interrompida | Rascunho, etapa atual e seleção visíveis ao retornar |
| Decisão com consequência | Efeito e estado junto da ação, informação essencial visível, próxima etapa clara |
| Vários perfis | Comece pelas tarefas mais frequentes de cada perfil. Ofereça detalhes ou preferências sem deslocar controles conhecidos. |

São hipóteses de comportamento. Entrevista, observação e teste com pessoas permitem confirmar. Não derive habilidade de idade, aparência ou profissão isoladamente.

## Guiar a atenção

Faça um pequeno roteiro de leitura para cada tela antes do CSS. Exemplo: primeiro saldo e situação, depois próximo vencimento, depois a ação, por último histórico e análise. Use contraste relativo, peso, escala e posição para materializar a sequência. Elementos relacionados ficam próximos. Identidade visual continua na casca, nos dados, nos controles e nos estados. Ela ajuda a reconhecer uma área em vez de criar um novo estímulo a cada cartão.

O modelo Guided Search 6.0 de Wolfe (2021) liga a busca visual a objetivos, sinais visuais, experiência e significado. O resultado não é uma fórmula universal de posição ou quantidade de elementos. A W3C também orienta a reduzir distrações e ajudar pessoas a retomarem suas tarefas. [Wolfe](https://doi.org/10.3758/s13423-020-01859-9), [WAI, foco](https://www.w3.org/WAI/WCAG2/supplemental/objectives/o5-user-focus/).

## Agrupamento perceptual e memória

| Princípio estudado na pesquisa de Gestalt | Decisão de interface |
| --- | --- |
| Proximidade | Valor, unidade, período e explicação ficam juntos. O rótulo do campo fica mais próximo do seu campo do que do anterior. |
| Similaridade | Controles que fazem a mesma coisa repetem peso, forma e posição. Um estado diferente ganha sinais distinguíveis. |
| Região comum | Uma superfície ou divisor reúne o conteúdo que pertence à mesma tarefa. Elimine caixas que não definem uma relação. |
| Continuidade e conexão | Uma trajetória, sequência ou relação explícita pode ligar dados. Use a conexão para comunicar tempo ou dependência real. |
| Figura e fundo | O elemento prioritário se destaca em relação ao contexto. Mantenha as áreas de apoio menos competitivas. |

Essas aplicações vêm da revisão de [Wagemans et al. (2012)](https://elderlab.yorku.ca/wp-content/uploads/2016/12/WagemansPsychBull12.pdf), com exemplos de interface sobre [proximidade](https://www.nngroup.com/articles/gestalt-proximity/) e [região comum](https://www.nngroup.com/articles/common-region/) do NN/G. A pesquisa de [Cowan (2001)](https://doi.org/10.1017/S0140525X01003922) descreve limitações de retenção sob determinadas condições. Coloque a informação de que a pessoa precisa onde ela precisa usá-la, agrupe o que tem significado comum e permita retomar o contexto. A quantidade de opções depende da tarefa e de como elas podem ser reconhecidas.

**Teste:** em cinco segundos, peça que alguém diga o primeiro dado que viu, o que ele significa e onde iria para agir. Tire a cor da captura e repita a leitura. Registre divergências entre o roteiro previsto e o percorrido. Um fundo intenso vale quando ajuda a encontrar a prioridade. [NN/G, hierarquia visual](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/).

## Reconhecimento e significado dos ícones

Uma pessoa pode reconhecer uma figura e ainda assim interpretar sua ação incorretamente. Teste os dois aspectos no próprio contexto: "o que você está vendo?", "o que acontecerá se tocar?". Escolha símbolos que o público associa à ação. Para rótulos importantes, use ícone e texto juntos. Mantenha família, peso, proporção e significado coerentes. Ícone decorativo recebe `aria-hidden="true"` ou `alt=""`; controle com ícone sozinho precisa de nome acessível e rótulo ou pista visível quando o sentido não é inequívoco.

Exemplos para um financeiro: carteira para saldo, calendário para vencimentos, setas de entrada e saída com seus rótulos, lupa junto de busca, símbolo de adição junto de "Novo lançamento". Ícones de categorias ganham função quando ajudam a percorrer resultados ou distinguir tipos. Faça a biblioteca servir essas associações.

Fontes: [NN/G, reconhecimento e recordação](https://www.nngroup.com/articles/recognition-and-recall/), [interpretação de ícones](https://www.nngroup.com/articles/how-to-test-digital-icons/), [WAI, compreensão](https://www.w3.org/WAI/WCAG2/supplemental/objectives/o1-understandable/).

## Ajuda no momento certo

| Dúvida | Padrão |
| --- | --- |
| O que significa este valor ou situação? | Rótulo claro e definição curta junto do dado. Quando a distinção muda a decisão, a definição fica visível. |
| Como preencher o campo? | Texto curto abaixo do rótulo com formato, exemplo ou origem da informação. `aria-describedby` aponta para esse texto. |
| O que faz esse ícone isolado? | Nome acessível e rótulo quando necessário. Tooltip curto ao foco e hover como complemento. |
| Como funciona uma tarefa complexa? | Ajuda sob demanda perto da etapa, com fechamento e reabertura, sem cobrir a ação. |
| O que aconteceu depois de agir? | Estado, confirmação e recuperação no contexto da ação. |

O hint deve prevenir uma dúvida que realmente existe. Teste o rótulo antes de acrescentar texto. Evite repetir a descrição do campo. Explicação essencial à decisão não fica escondida em tooltip. Ajuda longa, links e ações pertencem a conteúdo visível ou a um painel que pode receber foco. No celular, a ajuda acessível por toque preserva a tarefa.

As práticas vêm da [orientação do DWP](https://design-system.dwp.gov.uk/guidance/hint-text), do [Atlassian Design System](https://atlassian.design/components/tooltip/usage) e do [NN/G, ajuda contextual](https://www.nngroup.com/articles/onboarding-tutorials/). Revele detalhes de acordo com a necessidade, como em [progressive disclosure](https://www.nngroup.com/articles/progressive-disclosure/).

## Avaliação

- Compare a ordem de atenção com a tarefa e o público, no celular e no PC.
- Verifique se é possível entender a ação e seu efeito usando os rótulos, sem depender da memória.
- Abra a ajuda com teclado e toque, confira foco, fechamento e preservação do trabalho.
- Avalie tempo, erros, desvios e entendimento do resultado em uma tarefa representativa. A beleza percebida entra junto da facilidade percebida. Ambos são distintos do desempenho observado.
