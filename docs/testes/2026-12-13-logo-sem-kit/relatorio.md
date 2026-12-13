# Logo feito sem o kit: o que ele teria evitado

Data: 2026-12-13. Produto: app nacional de bicos do dono, com telas prontas e sem marca definitiva. Agente: Claude Code, numa sessão no WSL. Pedido do dono: "quero criar um logo para ele use do kit frontend para ajudar e faça as perguntas para mim".

## O que aconteceu

O kit não estava instalado no projeto: não havia `.agents/skills/kit-frontend`, `CLAUDE.md` nem ponte global no WSL. A instalação global da máquina fica no usuário do Windows, que não é o usuário do WSL. O agente não perguntou onde ficava o kit e usou só os arquivos do produto: tokens, fonte e a marca provisória. É um controle sem kit, sem ter sido planejado como tal.

| Rodada | O que o agente mostrou | O que o dono disse |
| --- | --- | --- |
| 1 | 4 conceitos de "1" num quadrado arredondado × 4 paletas ([captura](rodada-1.png)) | "gostei bastante das cores do eletrico porem as logos parecem que veio bugadas" |
| 2 | 8 símbolos refeitos, na paleta violeta e lima | "achei interessante a sacada do balão e muito promissor a sacada da moeda" |
| 3 | 8 símbolos que somam balão e moeda ([captura](rodada-3.png)) | "achei essa nova rodada mais fraca", "não pedi para juntar os dois pois juntando os dois ficou ridiculo" |
| 4 | Duas famílias separadas, balão e moeda, e um prompt para outro modelo | "acho que essa cor não me interessa mais testa outras para eu ver" |
| 5 | 8 paletas nos mesmos símbolos, com um pedaço de tela | "as cores poderia ser uma cores mais jovens algo mais digital futuristga", "mostre tambem alguns paletas mais serias, outras paletas mais vivas com energia" |
| 6 | 12 paletas em três grupos, com degradê nas futuristas | O dono levou o logo para outro modelo de imagem |

A paleta violeta e lima agradou na rodada 1 e foi recusada depois da 4.

## O que o kit teria evitado

| Problema | Onde o kit já tratava |
| --- | --- |
| Todo símbolo era um "1" num quadrado colorido, também na barra do app | G17 em `references/gosto/perfil.md` e `g-logo-em-quadrado` em `references/marca/anti-generico.md` |
| Violeta `#5b3df5` como cor principal, depois recusada | `scripts/paleta.mjs` avisa: "Faixa do índigo e do violeta, comum em tela de gerador". Rodado depois, com a mesma cor, o aviso apareceu |
| Quase preto com menta ou ciano neon, entre as futuristas | "Quase preto com um acento neon", em `anti-generico.md` |
| Riscos de brilho e seta para cima nos símbolos | "Ícone de faíscas para inteligente, raio para rápido", em `anti-generico.md` |
| "Moderno e digital" oferecido como personalidade | `references/marca/criar-marca.md`: "moderno" não vale como palavra de personalidade |
| Logo desenhado antes de definir a marca e de ver uma tela | Etapas 2 a 4 da `SKILL.md`: brief, direções e só então o kit de identidade |
| Símbolo desenhado pelo agente em seis rodadas, até o dono ir a outro modelo | "Para símbolo memorável, indique gerador de imagem ou designer", em `criar-marca.md` |
| Rodada 1 entregue sem o agente olhar a imagem | Etapa 7: olhar a captura antes de relatar |

## O que faltou no kit

1. **Instalação que alcance o WSL.** `instalar --global` grava no usuário de quem roda. No Windows, não chega ao WSL, e o WSL não tinha Node. O agente só conseguiu rodar os scripts com o Node do Windows: `"/mnt/c/Program Files/nodejs/node.exe" bin/kit.mjs ...`.
2. **Dependência não declarada.** `logotipo.py` pede Python com fonttools; no Python do WSL ele faltava. A `SKILL.md` só citava Node e Chrome.
3. **Prancha para logo.** `prancha.mjs` compara telas. Para logo, o agente montou à mão a prancha que funcionou: 16 a 48 px, claro e escuro, barra do app e ícone na tela do celular.
4. **Ícone de app e logo na tela.** O ícone de aplicativo é quadrado por exigência da plataforma; a G17 trata do logo na interface. O kit não separava os dois casos.
5. **Glifos ambíguos.** Na fonte do produto, o "1" de "1Extra" lia como "l". O kit não pedia essa conferência.
6. **Alto contraste na paleta.** O produto tem três temas; `paleta.mjs` gerava dois.
7. **"Futurista" sem caminho.** A lista anti-genérico proíbe os atalhos futuristas mais comuns, mas não dizia o que oferecer quando o dono pede exatamente isso.
8. **Prompt para gerador de imagem.** O kit manda indicar um gerador, sem modelo de prompt. O dono pediu um.
9. **Duas ideias aprovadas.** O perfil registra que o dono mistura propostas, mas não que a mistura é decisão dele.

## O que funcionou e vale guardar

- Mostrar as paletas no mesmo símbolo e num pedaço de tela real, com o contraste do botão calculado. Foi a rodada em que o dono respondeu com mais precisão.
- Separar as paletas em grupos de personalidade (futurista, séria, viva), como pedido.
- Desenhar o "1" à mão e usá-lo no ícone e no nome resolveu a leitura de "lExtra".

## O que mudou no kit (3.3.0)

| Falta | Mudança |
| --- | --- |
| 1 e 2 | `kit diagnostico`: Node, navegador, Python com fonttools e brotli, instalação no projeto e na conta, e o aviso do WSL. `SKILL.md` e `README.md` citam o Python e o Node do Windows no WSL |
| 3 | `scripts/prancha-marca.mjs` e o comando `prancha-marca`: cada SVG de 16 a 96 px, claro, escuro, em uma cor, recortado como ícone, com área segura e na barra. Acusa `<text>`, falta de `viewBox`, imagem dentro do SVG, fundo quadrado e nome com 1, l, I, 0 ou O |
| 4, 5 e 9 | `references/marca/simbolo-e-icone.md`: ícone não é logo na tela, área segura, 16 px, caracteres que se confundem, rodadas de símbolo e os sinais do dono de 13/12. `perfil.md` ganhou a regra "misturar é decisão dele"; `anti-generico.md`, o clichê dos dois objetos somados |
| 6 | `paleta.mjs --tema alto-contraste`: fundo preto, texto branco, cor da marca clareada até 7:1 só na ação |
| 7 | `criatividade.md`: o que oferecer quando pedem futurista, digital ou jovem, sem os atalhos da lista |
| 8 | `assets/modelos/prompt-logo.md`, com lista de conferência |

A prancha de marca foi provada com os ícones de balão e moeda da rodada 4 e um logo com `<text>`. Ela acusou o fundo quadrado, a falha do texto e o "1" do nome; na versão em uma cor, o ícone com fundo virou um bloco, e o aviso passou a dizer isso.

Verificação em 13/12/2026, com o Node 24.19.0 do Windows chamado do WSL: `node bin/kit.mjs empacotar` gerou `dist/prompt-unico.md` com 31.937 tokens (antes, 31.726; o teto do teste é 32 mil). `node ferramentas/validar.mjs`: "Tudo certo: 5 PRD(s), 97 arquivo(s) Markdown". `node ferramentas/testar.mjs`: 50 testes, 50 passaram, nenhum pulado, em 591 s.

## Limites

Avaliação do agente que fez o trabalho, sem avaliador externo. O dono não comparou com uma versão feita com o kit. As frases são as do dono nesta conversa, com a grafia original.
