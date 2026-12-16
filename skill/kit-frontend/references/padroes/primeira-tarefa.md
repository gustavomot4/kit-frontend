<!-- prompt-unico:inicio -->
# A tarefa na primeira tela

Observação do 1Extra, 16/12/2026. Compare o que a pessoa vê sem rolar no celular e no PC. Recolha o que compete com a tarefa. Aulas têm índice junto ao conteúdo no celular e lateral no PC. Mantenha a escrita visível, preserve o rascunho em falhas e recolha a dica inicial só após o primeiro envio próprio confirmado por conversa. Permita reabri-la. Preserve avisos obrigatórios. Teste retorno, teclado e texto ampliado. O aviso `q-primeira-tarefa` aponta alvos fora da janela, recortados ou encobertos. Se a tarefa for ambígua, marque o alvo com `data-kit-prioridade`. Sem medição, confira a captura.
<!-- prompt-unico:fim -->

## Como escolher o que aparece primeiro

O relato original foi “tem alguma coisa que ocupa a tela primeiro e depois vê o core da tela”. Se digitar for a própria tarefa, entregue o campo de busca aberto. Preserve o tamanho de toque e o nome acessível dos controles ao compactar.

Anote o verbo e o objeto da visita. Entre pelo caminho habitual, com dados fictícios de tamanho realista. Registre a primeira coisa útil que se pode ler ou acionar sem rolar e a primeira ação para chegar ao que faltou. Uma tela de busca vazia pode começar pela pergunta. Uma página de apresentação pode ter leitura longa.

| A pessoa entra para | Celular | Computador |
| --- | --- | --- |
| Escolher um item | Título curto, lupa com nome e filtros com contagem, primeiro resultado legível. Identifique filtros ativos e ofereça remoção. | Controles alinhados com a lista. Use colunas quando ajudarem a comparar. |
| Continuar uma aula | Mídia ou texto, botão “Aula 2 de 6” junto ao conteúdo, anterior e próxima. A lista abre na atual, antes da descrição longa. | Índice ao lado, item atual identificado por texto e `aria-current`. Preserve a posição ao recolher. |
| Conversar | Destinatário e assunto uma vez. Histórico com rolagem própria. Campo e envio acima da área segura. | Detalhes do assunto ao lado quando forem úteis. Preserve espaço para a resposta. |
| Decidir se aceita um serviço | Valor, local, quando e o que fazer. Conta usada junto à ação, com acesso à troca. | Compare condições e ação próximas. Após sucesso mostre o estado e como acompanhar ou desfazer, se permitido. |
| Preencher dados | Etapa atual, progresso breve e primeiro campo. “Ver etapas” expande. Em listas extensas, busque por nome e mantenha escolhas visíveis. | Índice lateral com retorno às etapas disponíveis. Ao trocar de etapa, leve o foco ao título. |
| Entrar ou criar conta | Campos e ação principal cedo. Exiba regras de senha ao preencher, recuperação e confirmação acessíveis. | Limite a largura dos campos. Após entrar, dê um destino claro e mantenha a segurança da conta acessível. |

## Prova de interação

1. Abra os filtros. Escolha uma opção, entre num seletor secundário e pressione Escape duas vezes. Primeiro volta ao painel com a seleção. Depois volta ao botão de filtros. Teste remover, buscar, abrir um item e voltar à posição original.
2. Troque de aula com o índice recolhido. Reabra e confira a atual. Diferencie a aula aberta da conclusão registrada pelo serviço.
3. Simule uma falha de envio, tente de novo e troque de conversa. Reabra a primeira com histórico. Baseie a dica em confirmação própria por conversa, inclusive quando houver paginação. Mantenha avisos obrigatórios e erros disponíveis. Não envie mensagens reais durante o ensaio.
4. Digite, volte de etapa pelo teclado e amplie o texto. Preserve rascunho, seleção e foco ao mudar de largura. Confira se um botão fixo ou o acesso a Libras cobre o último campo.
5. Compare as capturas com o mesmo estado, no topo e no fim. Se a pessoa pediu aprovação visual, mostre os dois tamanhos e os estados que mudam antes de aplicar. Em aparelho físico, abra o teclado e confira a escrita. Registre o que ficou sem teste.

## Como medir

Use `--celular-curto` para incluir 369 × 670 px além das quatro janelas habituais. É uma aproximação da área útil observada. Ajuste a avaliação manual ao aparelho real. Em `resultado.json`, veja `medidas["celular-curto"].primeiraTarefa` e compare com `medidas.desktop.primeiraTarefa`.

A sonda procura, dentro de `main`, histórico com campo, etapas com campo ou busca seguida por lista ou tabela. Em estrutura ambígua marque o alvo concreto com `data-kit-prioridade="resultado"`, `"campo"`, `"aulas"`, `"mensagem"` ou `"acao"`. Por exemplo, marque o botão que abre o índice e o campo de escrever na tela correspondente. Evite marcar o contêiner da página ou cada item da lista. As marcações visíveis substituem a inferência. Sem sinal, o vetor vazio indica que a tarefa ficou sem medição.

O relatório inclui origem, tipo, posição vertical, altura dentro dos recortes e estado. Em janelas acima de 480 px, o kit avisa se o alvo estiver fora, se sobrar menos de 44 px em algum eixo (ou menos que o próprio alvo quando menor) ou se a amostra da faixa inicial estiver encoberta. É uma heurística de composição. A altura mede geometria e pode ser positiva atrás de uma camada. Uma indicação de visibilidade ainda pede leitura da captura e teste de interação. Depois de conferir uma exceção intencional, `data-conferido="q-primeira-tarefa"` no bloco silencia apenas o aviso e conserva a medição.

Experimente o [exemplo de oficina](../../assets/exemplos/primeira-tarefa.html) em janela estreita e larga. A simulação usa conteúdo local e não faz inscrições ou envios.

Use `?aula` ou `?conversa` no fim do endereço para abrir esses estados. Em `?conversa&falha`, o primeiro envio falha e a nova tentativa funciona. O exemplo tem uma conversa, com sucesso confirmado em memória. Teste a separação entre conversas e o histórico paginado no produto.
