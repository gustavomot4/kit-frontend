# Três direções da Lastro

## Referências de fora do setor

Medidas em 19/12/2026 com `scripts/medir-referencia.mjs` nos exemplos locais fornecidos pelo próprio kit. São referências de composição para esta demonstração.

| Referência | Setor | Medida | O que levar |
| --- | --- | --- | --- |
| Escola de idiomas, página inicial | Educação | [Captura](../referencias/home.jpg). Montserrat, maior tipo 60 px e cor de marca em grandes áreas. | Uma informação principal com escala suficiente para orientar a leitura; interpretação de clareza. Em A e C, saldo e saldo projetado ocupam essa área. |
| Clínica, tela Hoje | Saúde | [Captura](../referencias/hoje.jpg). Figtree, maior tipo 34 px, superfícies brancas e verde suave; raios de 10 a 16 px. | Sequência de eventos com datas, informação contextual e estado; interpretação de proximidade. Em B, vencimentos ordenados por dia guiam o trabalho. |

Os elementos gráficos do site educacional e as rotinas da clínica são específicos daqueles exemplos. As interpretações acima são hipóteses de design.

## Conceitos

| Direção | Conceito | Origem | Primeira ideia? |
| --- | --- | --- | --- |
| A — Livro-caixa | O saldo de hoje abre o livro de registros. | Extrato e livro-caixa | Sim |
| B — Próximos dias | Os vencimentos formam uma agenda de decisões do caixa. | Calendário de compromissos e referência da clínica | Não |
| C — Balanço | O saldo futuro é uma conta visual que relaciona o dinheiro de hoje e o que está em aberto. | Equação do fluxo e composição por contraste de escala | Não |

## Decisões de composição

**Tarefa e condição de sucesso:** identificar o saldo, o próximo compromisso e a ação para registrar um novo lançamento. As três propostas usam a mesma empresa, o mesmo período, valores e movimentações.

| Decisão | A | B | C |
| --- | --- | --- | --- |
| Entrada | Saldo de hoje | Primeiro vencimento | Saldo e previsão juntos |
| Maior área | Painel de saldo e lista breve | Calendário em sequência | Conta visual do saldo |
| Agrupamento | Extrato por data; próximos compromissos mistos | Vencimentos por dia | Entradas e saídas por natureza |
| Detalhe | Link para a lista correspondente | Vencimentos em agenda; extrato abaixo | Recebimentos e pagamentos separados |
| Expressão | Verde pino, linha de livro-caixa e números grandes | Azul e datas em destaque | Preto azulado, dourado e tipografia editorial no título |
| Celular | Saldo, vencimentos, resumo, extrato | Vencimentos, resumo, saldo, extrato | Saldo, componentes, projeção, contas, extrato |

Diferenças mantidas em escala de cinza: A organiza em navegação lateral e duas colunas, B prioriza a fila por dia em tela ampla, C começa pela relação matemática e separa as listas pelo sentido do fluxo.

Estados que desafiam as ideias: nomes de clientes longos, ausência de vencimentos ou saldo negativo. A tela-modelo deverá provar vazio, carregamento, erro e sucesso.

Hipótese a validar com o dono: qual pergunta deve comandar a primeira dobra. Os dados representam um ensaio sem pesquisa com empresas reais.

## Do's and Don'ts

Na direção B, usamos system-ui no texto de apoio porque as datas e os títulos condensados em Big Shoulders Display já dão caráter à agenda. A letra do sistema mantém a leitura familiar em cada aparelho. O alerta automático sobre fonte genérica foi mantido e explicado para a avaliação.
