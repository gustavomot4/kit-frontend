# Kit de frontend

Artefatos que qualquer agente de código usa para criar frontend com a sua cara, padrões consolidados do mercado e acessibilidade medida. O objetivo é parar o ciclo de refatorar telas que não agradaram.

| A causa do retrabalho | O que o kit faz |
| --- | --- |
| Visual decidido sem saber o que a marca quer dizer | [Brief de marca](skill/kit-frontend/references/marca/criar-marca.md) com mensagem, personas, concorrentes e voz, antes de qualquer tela |
| Pessoa sem fonte, cor, voz nem mensagem | [Caminho para quem não tem nada](skill/kit-frontend/references/marca/criar-marca.md#quando-a-pessoa-não-tem-nada): perguntas simples e opções para escolher, com [gerador de paleta](skill/kit-frontend/scripts/paleta.mjs) e [guia de fontes](skill/kit-frontend/references/recursos/fontes.md) |
| Código antes de a direção visual ser aprovada | Três direções em imagem, [comparadas](skill/kit-frontend/scripts/comparar-direcoes.mjs) para não serem a mesma tela, e tela-modelo: o agente para e espera |
| Gosto que precisa ser repetido a cada projeto | [Perfil de gosto](skill/kit-frontend/references/gosto/perfil.md) tirado das suas reprovações reais |
| "Está pronto" sem prova | [Verificador](skill/kit-frontend/scripts/verificar.mjs) que abre a tela no navegador e mede |
| Correção numa tela, esquecida nas outras | Toda reprovação vira regra em `design/correcoes.md` e volta para o kit |
| Logo que só funciona grande, ou preso num quadrado | [Prancha de marca](skill/kit-frontend/scripts/prancha-marca.mjs) de 16 a 96 px, em uma cor e como ícone, com as regras de [símbolo e ícone](skill/kit-frontend/references/marca/simbolo-e-icone.md) e um [prompt para gerador de imagem](skill/kit-frontend/assets/modelos/prompt-logo.md) |
| Cara de IA | [Lista do que denuncia](skill/kit-frontend/references/marca/anti-generico.md) e [método de identidade](skill/kit-frontend/references/marca/identidade.md) |
| "Para todos" só no texto | [Fichas por público](skill/kit-frontend/references/qualidade/publicos.md) e [Libras e mídia](skill/kit-frontend/references/padroes/midia-e-libras.md), ativadas pelo `PRODUTO.md` e cobradas pelo verificador |
| Reinventar o que já existe | [Padrões](skill/kit-frontend/references/) tirados do [benchmark](docs/pesquisa/benchmark.md) |
| Tela correta, mas sem impacto | [Criatividade](skill/kit-frontend/references/marca/criatividade.md), medida [nos sites que você admira](docs/pesquisa/referencias-sites.md) |
| Cores que competem com a tarefa | [Harmonia e papéis da cor](skill/kit-frontend/references/marca/cores.md), com cinco relações cromáticas em OKLCH e verificação de contraste |
| O usuário precisa adivinhar por onde começar | [Atenção, reconhecimento e ajuda contextual](skill/kit-frontend/references/padroes/atencao-e-ajuda.md) aplicados no [teste do financeiro Lastro](docs/testes/2026-12-19-financeiro/relatorio.md) |
| Marca que só aparece na home | [Estudo de identidade e sistemas](docs/pesquisa/identidade-e-sistemas.md): sete referências novas, regras compartilhadas e aplicação nos componentes |
| Sem imagem, animação nem 3D | [Gráficos 2D, 2.5D e estúdio de produto](skill/kit-frontend/references/recursos/graficos.md) e [catálogo de bibliotecas e repositórios](skill/kit-frontend/references/recursos/bibliotecas.md) |

Princípio: **convenção na interação, identidade na expressão.** Como navegar e preencher segue o que as pessoas conhecem; tipografia, cor, forma e voz são do produto.

## Instalar

Precisa de Node 22 ou mais novo e de git com acesso ao repositório, que é privado. O logotipo pede também Python com `fonttools` e `brotli`. Clone o kit uma vez, ao lado dos seus projetos:

```bash
git clone https://github.com/gustavomot4/kit-frontend.git
```

Depois, dentro de cada projeto:

```bash
node ../kit-frontend/bin/kit.mjs instalar
```

Isso coloca a skill em `.agents/skills/kit-frontend/`, cria as pontes de cada agente detectado e `design/correcoes.md`. Nada do projeto é sobrescrito: blocos em arquivos existentes ficam entre marcadores, e `DESIGN.md`, `PRODUTO.md` e `design/correcoes.md` nunca são tocados.

Para valer em todos os projetos da máquina:

```bash
node ../kit-frontend/bin/kit.mjs instalar --global
```

Para saber o que falta na máquina e se o kit está instalado no projeto:

```bash
node ../kit-frontend/bin/kit.mjs diagnostico
```

No WSL, o Windows e o Linux têm pastas de usuário diferentes: `--global` de um lado não vale no outro. Instale nos dois, ou aponte a outra pasta com `--home`. Sem Node no WSL, rode o kit com o Node do Windows (`"/mnt/c/Program Files/nodejs/node.exe" ../kit-frontend/bin/kit.mjs ...`), que também acha o Chrome do Windows.

Para atualizar, rode `git pull` no clone e `node ../kit-frontend/bin/kit.mjs atualizar` no projeto. A instalação com `npx github:` não funciona no npm 12, que bloqueia pacotes vindos de git por padrão.

### Compatibilidade

| Agente | Como recebe |
| --- | --- |
| Claude Code | `.claude/skills/` e `CLAUDE.md` (sempre) |
| Codex, Amp, opencode, Zed, Factory, Devin e outros | `AGENTS.md` e `.agents/skills/` |
| Cursor | `.cursor/skills/` e `.cursor/rules/`, quando detecta `.cursor/` |
| GitHub Copilot | `.github/skills/` e `.github/copilot-instructions.md`, quando detecta `.github/` |
| Gemini CLI | `AGENTS.md`, `.agents/skills/` e `.gemini/skills/` |
| Windsurf, Cline | Regra em `.windsurf/rules/` e `.clinerules/` |
| ChatGPT, Gemini, Claude na web, ou qualquer LLM sem arquivos | Cole [`dist/prompt-unico.md`](dist/prompt-unico.md) |

Force outros agentes com `--agentes cursor,copilot` ou `--agentes todos`. O Codex achou e seguiu a skill num [teste real](docs/testes/2026-10-31-outro-agente/relatorio.md). Nos outros, testei a instalação e os arquivos gerados, mas não abri cada agente para confirmar que lê as pontes.

## Usar

Peça o que pediria normalmente: "cria o painel de agendamentos". O agente acha a skill e segue as etapas:

1. **Entende** o produto em `PRODUTO.md`, com no máximo 5 perguntas.
2. **Define a marca** em `MARCA.md`: mensagem, personas, concorrentes, personalidade e voz. Você confirma.
3. **Mostra três direções** em imagem. Você escolhe ou mistura.
4. **Trava** a decisão em `DESIGN.md`, o formato aberto do Google, e faz o kit de identidade: logotipo, ícone, fontes e manual.
5. **Constrói a tela-modelo** em código. Você aprova.
6. **Constrói o resto**, por entregas de até 3 telas, consultando os padrões.
7. **Verifica** cada tela e mostra o resultado real.
8. **Aprende:** cada reprovação vira regra e é corrigida em todas as telas.

## Comandos

Rode dentro do projeto, para as capturas ficarem na pasta dele.

```bash
node ../kit-frontend/bin/kit.mjs verificar http://localhost:5173/agenda
```

```bash
node ../kit-frontend/bin/kit.mjs direcoes design/direcoes
```

```bash
node ../kit-frontend/bin/kit.mjs escolha design/direcoes
```

```bash
node ../kit-frontend/bin/kit.mjs contraste DESIGN.md
```

```bash
node ../kit-frontend/bin/kit.mjs marca
```

```bash
node ../kit-frontend/bin/kit.mjs paleta "#0e5f4b"
```

```bash
node ../kit-frontend/bin/kit.mjs paleta "#0e5f4b" --tema alto-contraste
```

Use `--harmonia` para explorar acentos relacionados à cor primária. As opções são `analoga`, `monocromatica`, `complementar`, `complementar-dividida` e `triadica`. Confira o efeito nas áreas e nos controles onde as cores serão usadas.

```bash
node ../kit-frontend/bin/kit.mjs paleta "#087f79" --harmonia analoga
```

```bash
node ../kit-frontend/bin/kit.mjs prancha-marca design/marca --nome "Nome"
```

```bash
node ../kit-frontend/bin/kit.mjs referencia https://site-de-que-voce-gosta.com.br
```

Para uma foto de produto, copie [as cenas](skill/kit-frontend/assets/estudio-3d) para `design/estudio-3d/` e escolha um dos caminhos do [guia do estúdio](skill/kit-frontend/references/recursos/graficos.md). O Blender usa a CPU e pode salvar a cena editável. O navegador usa WebGPU e precisa do pacote local descrito no guia. Ambos geram PNG e versões WebP para a página.

```bash
node ../kit-frontend/bin/kit.mjs estudio-3d design/estudio-3d/cena-modelo.html --nome frascos --saida design/imagens --amostras 200
```

```bash
blender --background --factory-startup --python-exit-code 1 --python design/estudio-3d/blender-cena.py -- --saida design/imagens/frascos.png --blend design/estudio-3d/frascos.blend --tamanhos 1200,800
```

```bash
node ../kit-frontend/bin/kit.mjs coletar
```

Depois de mudar a skill ou um PRD, rode dentro do clone do kit:

```bash
node bin/kit.mjs empacotar
```

`verificar` testa 1440 × 900, 768 × 1024, 375 × 812 com toque e 320 × 256 (zoom de 400%). Mede foco, movimento reduzido, letra em 200%, espaçamento, alto contraste, fotos cortadas e peso. Guarda a página inteira, `prancha.html` e `leitor-de-tela.txt`. Com `publicos:` no `PRODUTO.md`, ou `--publicos`, o rigor muda conforme quem usa.

Em cada tela informada, o verificador procura âncoras locais sem destino, conteúdo como `R$ NaN` ou templates expostos e até 30 destinos internos distintos. Para links HTTP, informa 404 e 410 confirmados. Redirecionamentos e outras respostas ficam inconclusivos. Links externos e âncoras de outras páginas pedem a [verificação da jornada](skill/kit-frontend/references/qualidade/jornadas.md). Use `<code>` para mostrar exemplos de implementação intencionais.

### Conferir menus e dados longos

O kit mede a área livre em cada tamanho. Na lateral, compare os pixels disponíveis para destinos antes e depois de mudar o cabeçalho ou o perfil. Em `resultado.json`, consulte `medidas.desktop.espacoUtil` e as medidas correspondentes de `tablet`, `celular` e `zoom`.

Para ensaiar com textos fictícios, use uma tela de teste. Este exemplo roda na pasta do kit e compara o mesmo menu com duas soluções de layout.

```bash
node bin/kit.mjs verificar ferramentas/fixtures/extremos-equipe.html "ferramentas/fixtures/extremos-equipe.html?adequado" --extremos
```

O ensaio aponta cortes novos, rolagem horizontal adicional e perda de espaço para os destinos. O verificador restaura os textos e mantém as capturas da tela original. A opção `--extremos` não preenche campos, dispara cliques nem envia formulários. A aplicação pode observar as alterações temporárias do DOM. Use dados de teste.

- O kit procura nomes e cargos pelos atributos `itemprop`, `data-testid`, `id` e `class`. Também testa os rótulos dos menus e o texto das células de tabela. O limite é de 24 amostras por tipo em cada tamanho.
- Use `data-kit-extremo="nome"`, `"cargo"`, `"menu"`, `"texto"` ou `"codigo"` no elemento desejado. O tipo `codigo` gera uma referência longa sem espaços. Para excluir um trecho, use `data-kit-extremo="ignorar"`. Formulários, editores e regiões de anúncio ficam fora.
- Confira `medidas.desktop.extremos.porTipo` e `amostras`. Zero amostras significa que nenhum conteúdo elegível estava visível. Abra o estado necessário em uma página de teste. O kit respeita reticências e limites de linhas intencionais. Confira à mão se o texto completo continua disponível.

Os avisos de espaço são critérios do kit para revisão visual. Acima de 480 px de altura, `q-espaco-menu` sinaliza uma lateral com menos de 60% da altura para os destinos ou mais de 25% para o topo ou o rodapé. `q-espaco-util` sinaliza menos de 50% da área livre, lateral mais larga que um terço da janela, topo ou rodapé acima de 25% da altura ou barras horizontais ocupando mais de 35% juntas. As áreas sobrepostas são descontadas uma vez. Após conferir um caso intencional, marque o bloco com `data-conferido="q-espaco-menu"` ou `data-conferido="q-espaco-util"`. As medidas continuam disponíveis.

### O que dá para fazer antes de rolar?

Abra o [exemplo interativo](skill/kit-frontend/assets/exemplos/primeira-tarefa.html) em janela estreita e larga. A [ficha de prioridade](skill/kit-frontend/references/padroes/primeira-tarefa.md) traz os critérios e o roteiro de interação para listas, aulas, conversas, detalhes e cadastro.

```bash
node bin/kit.mjs verificar skill/kit-frontend/assets/exemplos/primeira-tarefa.html --celular-curto --design docs/testes/2026-12-16-prioridade/design.md --saida ../verificacao-oficina
```

A opção acrescenta a captura `celular-curto.png` em 369 × 670 px. O verificador mede `primeiraTarefa` também nos tamanhos padrão. O aviso `q-primeira-tarefa` sinaliza um alvo que começa fora da janela, está recortado ou parece encoberto. Marque um elemento específico com `data-kit-prioridade="resultado"` se a inferência não representar a tarefa. Um vetor vazio indica falta de sinal. O verificador não executa a interação.

### Conferir componentes

O verificador percorre o Shadow DOM aberto, incluindo componentes aninhados e conteúdo distribuído por slots. Confere nomes e referências de acessibilidade na raiz de cada controle. Raízes fechadas e documentos em iframes ficam fora dessa varredura. Os alvos consideram as caixas do controle e de seus rótulos associados, sem somar o espaço vazio entre eles. Ainda é preciso testar o toque real. A contagem de ações principais distingue links de navegação de botões de ação.

Para testar o piloto de semântica ARIA, use uma cópia local do `axe.min.js` da [distribuição do axe-core](https://github.com/dequelabs/axe-core/releases/tag/v4.14.0):

```bash
node ../kit-frontend/bin/kit.mjs verificar http://localhost:5173/agenda --axe ./node_modules/axe-core/axe.min.js
```

`direcoes` compara propostas visuais e reprova as quase iguais. `coletar` traz as correções de um projeto para o kit. `empacotar` gera os estilos por seção e o prompt único.

## Estilos de partida

A exploração de [composições](skill/kit-frontend/references/marca/composicao.md) parte da tarefa e dos objetos do domínio para variar a organização da tela. O [estudo do Hydra](skill/kit-frontend/references/marca/aprendizado-hydra.md) registra partes boas e problemas observados, com orientações específicas para [conversa, área de trabalho e revisão](skill/kit-frontend/references/padroes/conversa-e-area-de-trabalho.md). Os modelos de ideias e de design ajudam a levar a direção escolhida para detalhe, estados e celular. A instalação leva as referências completas. O prompt único usa as sínteses marcadas nesses estudos para respeitar seu limite de contexto.

Receitas completas, extraídas de produtos reais. Dão estrutura e medidas; a identidade vem do `DESIGN.md`. [Quando usar cada um e o que trocar antes](skill/kit-frontend/references/recursos/estilos.md).

| PRD | Use para | Versão | Exemplos |
| --- | --- | --- | --- |
| [Design system base](prds/base-design-system/prd.md) | Produto sem PRD específico: landing, fluxo ou ferramenta, em linguagem sóbria, com neutros e um único acento | 3.0.0 | [landing](prds/base-design-system/exemplos/landing.png) · [ferramenta](prds/base-design-system/exemplos/ferramenta.png) |
| [Site de escola de idiomas](prds/site-escola-idiomas/prd.md) | Site institucional de escola de idiomas ou curso livre, voltado a matrícula e captação de contatos | 4.0.0 | [home](prds/site-escola-idiomas/exemplos/home.png) · [página de curso](prds/site-escola-idiomas/exemplos/pagina-de-curso.png) |
| [Sistema de gestão](prds/sistema-gestao/prd.md) | Sistema de trabalho com painel, agenda, cadastros, listas e relatórios. Traz também processo, arquitetura e validação | 3.0.0 | [painel](prds/sistema-gestao/exemplos/painel.png) · [agenda](prds/sistema-gestao/exemplos/agenda.png) |
| [Sistema de clínica no estilo conversa](prds/sistema-clinica-conversa/prd.md) | Sistema de atendimento com agenda, usado pela recepção no computador e no celular | 2.0.0 (rascunho) | [hoje](prds/sistema-clinica-conversa/exemplos/hoje.png) · [agenda](prds/sistema-clinica-conversa/exemplos/agenda-semana.png) · [celular](prds/sistema-clinica-conversa/exemplos/hoje-celular.png) |
| [Aplicativo acessível orientado a tarefas](prds/app-tarefas-acessivel/prd.md) | Aplicativos de atendimento, catálogos, comunidades e solicitações, com controles grandes, formulários por etapas e três temas | 2.0.0 (rascunho) | [catálogo](prds/app-tarefas-acessivel/exemplos/catalogo.png) · [etapa de formulário](prds/app-tarefas-acessivel/exemplos/etapa.png) |

Marcas, nomes e dados das telas de exemplo são fictícios. O que ainda falha está em [pendências](docs/pendencias.md).

## Estrutura

```
.
├── README.md                 o que é e como instalar
├── AGENTS.md                 como trabalhar neste repositório
├── package.json              metadados do comando
├── bin/kit.mjs               instalador e comandos
├── skill/kit-frontend/       o que é instalado nos projetos
│   ├── SKILL.md              entrada: etapas e portões
│   ├── references/
│   │   ├── gosto/            perfil do dono e correções coletadas
│   │   ├── marca/            criar a marca, identidade, criatividade, anti-genérico
│   │   ├── padroes/          uma ficha por tipo de tela
│   │   ├── qualidade/        acessibilidade
│   │   └── recursos/         bibliotecas, fontes, gráficos e estilos de partida
│   ├── assets/
│   │   ├── modelos/          MARCA.md, DESIGN.md, PRODUTO.md, correções, mídia
│   │   ├── estudio-3d/       cenas para Blender e navegador com WebGPU
│   │   └── exemplos/         marca e design preenchidos
│   ├── scripts/              verificador, comparador de direções, contraste, paleta, referências, marca, logotipo, prancha, prancha de marca, tokens, estúdio 3D
│   └── estilos/              PRDs por seção (gerado)
├── prds/                     fonte dos estilos, com exemplos e o modelo de PRD novo
├── dist/                     prompt único e llms.txt (gerado)
├── docs/
│   ├── CONTRIBUTING.md       o padrão do repositório
│   ├── pendencias.md         o que falta fazer
│   ├── pesquisa/             benchmark e medições dos sites
│   ├── testes/               calibração e teste cego, com telas e relatório
│   └── auditorias/           registro das rodadas de auditoria
└── ferramentas/              validador do repositório, testes e fixtures
```

Na raiz fica só o que uma convenção exige ali. O validador recusa arquivo solto.

## Mudar o kit

Ver [CONTRIBUTING.md](docs/CONTRIBUTING.md) e [AGENTS.md](AGENTS.md). Antes de concluir:

```bash
node bin/kit.mjs empacotar
```

```bash
node ferramentas/validar.mjs
```

```bash
node ferramentas/testar.mjs
```

## Auditorias

- [Rodada de 2026-10-09](docs/auditorias/2026-10-09/relatorio.md): 168 achados nas versões 1.0.0 de três PRDs. As correções estão no `CHANGELOG.md` de cada um.
- Sem auditoria, por isso em `rascunho`: `app-tarefas-acessivel` e `sistema-clinica-conversa`. Os três estáveis estão em 3.x e 4.x e aguardam nova rodada.
