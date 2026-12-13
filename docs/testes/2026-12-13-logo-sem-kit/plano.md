# Plano: melhorias do kit a partir do logo feito sem ele

Data: 2026-12-13. Origem: [relatório deste teste](relatorio.md). Estado: em execução.

Num produto real do dono (um app nacional de bicos), um agente criou logo e paletas em seis rodadas sem carregar o kit, que não estava instalado no projeto. Lido depois, o kit teria evitado a maior parte do que o dono reprovou. As mudanças abaixo fecham as lacunas que apareceram e preservam o trabalho ainda não publicado que já estava na árvore (alterações de 14 e 18/11/2026).

## Mudanças

| # | O quê | Onde | Prova |
| --- | --- | --- | --- |
| 1 | Comando `diagnostico`: Node, navegador, Python com fonttools e brotli, instalação no projeto e na máquina, e o caso do WSL | `bin/kit.mjs` | Teste novo em `ferramentas/testar.mjs` |
| 2 | Dependências declaradas: Python com fonttools e brotli para `logotipo.py`; WSL roda os scripts com o Node do Windows | `SKILL.md`, `README.md` | Validador |
| 3 | Prancha de marca: cada SVG de 16 a 96 px, claro, escuro, uma cor, recorte do ícone e área segura, na barra do app; acusa `<text>`, falta de `viewBox` e nome com 1, l e I | `scripts/prancha-marca.mjs`, comando `prancha-marca` | Teste novo |
| 4 | `paleta.mjs --tema alto-contraste`: preto e branco, cor da marca só na ação, texto em 7:1 | `scripts/paleta.mjs` | Teste da paleta ampliado |
| 5 | Símbolo e ícone de aplicativo: ícone de app não é logo na tela (escopo da G17), área segura, 16 px, uma cor, glifos ambíguos, duas ideias aprovadas não viram um símbolo | `references/marca/criar-marca.md` | Leitura |
| 6 | Modelo de prompt para gerador de imagem de logo | `assets/modelos/prompt-logo.md` | Validador |
| 7 | Pedido de "futurista" sem cair nos clichês da lista | `references/marca/criatividade.md` | Leitura |
| 8 | Clichê novo de símbolo: dois objetos do setor somados num só | `references/marca/anti-generico.md` | Leitura |
| 9 | Caminho "pedido só de logo" e uso da prancha de marca | `SKILL.md` | Validador |
| 10 | Gosto: frases de 13/12/2026 com data, como sinais e uma regra de decisão | `references/gosto/perfil.md` | Leitura |
| 11 | Pendências do que ficou de fora | `docs/pendencias.md` | Leitura |
| 12 | Versão 3.3.0 | `SKILL.md`, `package.json` | Validador |

## Fora do escopo

- Achar o Chrome do Windows a partir do Node do Linux no WSL: exige converter caminhos e rede entre os dois sistemas. O `diagnostico` explica o caminho que funciona.
- Medir a área segura do ícone automaticamente: a prancha mostra o círculo; o olho confere.
- Promover os sinais de 13/12 a regras gerais: vêm de um projeto só. O `perfil.md` pede repetição em outro.

## Antes de concluir

`node bin/kit.mjs empacotar`, `node ferramentas/validar.mjs` e `node ferramentas/testar.mjs`, com o resultado real de cada um no relatório. Sem commit nem publicação: só com autorização.

## Execução, 13/12/2026

Os 12 itens foram feitos. Diferenças em relação à tabela:

- Item 5 virou um arquivo próprio, `references/marca/simbolo-e-icone.md`, com síntese marcada para o prompt único. `criar-marca.md` aponta para ele, para a prancha e para o modelo de prompt.
- Item 4: no alto contraste, a cor da marca só clareia quando não chega a 7:1 sobre o preto. Uma cor que já passa, como `#ffd400`, fica igual.
- Item 10: `perfil.md` ganhou só a regra "misturar é decisão dele". As outras frases de 13/12, inclusive a recusa de violeta com lima, ficaram em `simbolo-e-icone.md` como sinais de um projeto, fora do prompt único: com tudo no perfil, `dist/prompt-unico.md` passava de 32 mil tokens (32.565). Viram regra quando aparecerem em outro projeto.
- Item 9 ficou numa linha de "Escolha o caminho"; a etapa 4 não ganhou texto, pelo mesmo limite.
- A prancha de marca foi provada com os ícones de balão e moeda da rodada 4: acusou o fundo quadrado, o `<text>` e o "1" do nome. Na versão em uma cor, o ícone com fundo virou um bloco, e o aviso passou a dizer isso.

O resultado de empacotar, validar e testar está no relatório.

