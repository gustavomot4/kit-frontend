<!-- prompt-unico:inicio -->
# Elementos gráficos: 2D, 2.5D e 3D

Desenhe objetos reconhecíveis do produto. Comece com ruído em SVG, profundidade em CSS e movimento que explica a mudança de estado. Preserve botões, rótulos e foco quando um leque vira lista no celular. Rough.js com semente fixa pode destacar um dado. Use Three.js em tempo real na marca quando girar o objeto ajuda a decidir. Dê nome ao canvas, pausa ao movimento e uma versão estática com movimento reduzido ou sem WebGL.

Para a foto de capa, adapte uma cópia de `assets/estudio-3d/`. Renderize com `scripts/estudio-3d.mjs` em WebGPU ou execute `blender-cena.py` no Blender em segundo plano. Confira PNG e WebPs em 1200 e 800 px. Publique apenas as imagens com dimensões e texto alternativo. Registre a cena, a origem e os parâmetros em `design/midia.md`.
<!-- prompt-unico:fim -->

Origem: pedido do dono em 20/12/2026, depois do teste do estúdio de unhas: "aprimorar os elementos 3d, 2d 2.5d elementos graficos". Ele viu as sete técnicas aplicadas à mesma marca num laboratório e escolheu: "Níveis 1 e 2" (20/12/2026). Leitura das fontes, licenças e pesos medidos em `docs/pesquisa/benchmark.md`, seção "Gráficos 2D, 2.5D e 3D", no repositório do kit. Depois, o dono viu o 3D em tempo real na capa e achou "bem fraquinho", pedindo algo "mais profissional". Com o render do estúdio ao lado, aprovou: "gostei bastante pode adicionar tudo ao kit e instale o bender tambem" (20/12/2026). Daí o nível 3. Nenhuma técnica foi testada com pessoas.

## Onde cada nível entra

| Superfície | Nível 1 | Nível 2 | Nível 3 |
| --- | --- | --- | --- |
| Marca: site, landing, abertura | Sim | Sim. O 3D em tempo real só quando girar o objeto ajuda a decidir | Sim: é o padrão para o objeto-herói |
| Trabalho: agenda, lista, painel | Sim, sem passar para a área de leitura longa | Rough.js num destaque; 3D não | Não |
| Tarefa curta: agendamento, cadastro, pagamento | Quando o gráfico é o próprio controle ou mostra o estado (cartela em leque, meia-lua do prazo). Textura só na abertura e na conclusão | Não | Só na conclusão, se houver foto do produto |

O desenho precisa ser do mundo do produto, como o frasco de esmalte ou a cartela de cores do teste. Esfera, cubo e onda abstrata não identificam ninguém (`references/marca/anti-generico.md`).

## Nível 1: sem biblioteca

### Textura de material

Ruído do próprio SVG, como imagem de fundo, sobre a área de cor. Dá matéria ao esmalte, ao papel ou ao tecido e pesa cerca de 0,4 KB.

```css
.material { position: relative; overflow: hidden; }
.material::after { content: ""; position: absolute; inset: 0; pointer-events: none; mix-blend-mode: soft-light; opacity: .5;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E"); }
```

O verificador não mede contraste sobre a textura (`a11y-contraste-imagem`). Confira à mão e deixe a textura fora de texto corrido.

### Profundidade 2.5D em CSS

`perspective`, `rotate` e `translateZ` montam pilhas, leques e cartões inclinados: no teste, a cartela de esmalte em leque, em que a amostra escolhida sobe. Regras:

- O controle continua sendo `button` ou link, com o estado em `aria-pressed` ou `aria-current`.
- Texto inclinado se lê pior. Abaixo da largura em que o rótulo corta, e com letra a 200%, a pilha vira lista reta. No laboratório, isso aconteceu abaixo de 860px.
- No leque, cada peça cobre a de baixo perto do eixo. O rótulo vai na ponta, que fica livre, e as peças se abrem pelo menos 24° entre si. No teste, com 13° e o rótulo embaixo, só a peça escolhida mostrou o nome.
- Na lista reta, use raio em pixels (`26px 14px 14px 26px`). Misturar `999px` com raio pequeno faz o navegador reduzir todos os cantos juntos, e o lado pequeno fica reto.
- Sombra e brilho em degradê dão volume; sombra dura deslocada é outro clichê (`ia-sombra-dura`).

### Movimento que mostra causa

Anime o que muda o entendimento: a meia-lua do prazo que se enche até o dia de hoje, a amostra que sobe ao ser escolhida. Só CSS, dentro de `@media (prefers-reduced-motion: no-preference)`, terminando no estado final. Fora desse bloco, a tela já mostra o estado final. Animação por rolagem (`animation-timeline`) está no Baseline 2026, segundo o MDN: confira os navegadores do público antes de depender dela.

## Nível 2: biblioteca pequena

### Traço à mão com Rough.js

Círculo, sublinhado ou seta de caneta sobre o dado que decide, como "4 dias" para a manutenção. Tem licença MIT e pesa 8 KB comprimido. Sirva `roughjs/bundled/rough.js` pelo projeto.

```js
const svg = document.querySelector('svg.mao'), rc = rough.svg(svg, { options: { seed: 7 } });
svg.appendChild(rc.ellipse(180, 86, 340, 168, { stroke: '#f7d3da', strokeWidth: 3, roughness: 1.4 }));
```

- A `seed` fixa mantém o traço igual a cada carga: sem ela, a captura de hoje não é a de amanhã.
- O SVG do traço leva `aria-hidden="true"`: o dado já está no texto.
- Use em um ou dois pontos por tela. Rabisco em tudo é ruído.

### Objeto 3D com Three.js

Um objeto do produto gerado em código, sem modelo pronto: no teste, frascos de esmalte de vidro feitos com `LatheGeometry`, que gira um perfil em torno do eixo, mais `MeshPhysicalMaterial` com transmissão e verniz, e a luz de estúdio do `RoomEnvironment`. Tem licença MIT.

**Empacotar.** A versão 0.187 do npm só traz módulos, e módulo não abre como arquivo. Importe só o que usa e gere um arquivo único:

```js
// entrada-3d.mjs
import { WebGLRenderer, Scene, PerspectiveCamera, LatheGeometry, CylinderGeometry, Mesh, MeshPhysicalMaterial, Vector2, Group, PMREMGenerator, ACESFilmicToneMapping, SRGBColorSpace } from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
window.TRES = { WebGLRenderer, Scene, PerspectiveCamera, LatheGeometry, CylinderGeometry, Mesh, MeshPhysicalMaterial, Vector2, Group, PMREMGenerator, ACESFilmicToneMapping, SRGBColorSpace, RoomEnvironment };
```

```bash
npx esbuild entrada-3d.mjs --bundle --minify --format=iife --outfile=vendor/3d.min.js
```

Assim, o arquivo do laboratório ficou com 540 KB, 134 KB comprimido. Num projeto com bundler, importe direto: o bundler faz o mesmo corte.

**Regras de uso:**

| Regra | Como |
| --- | --- |
| Só desenha quando aparece | `IntersectionObserver`; fora da tela, não chame `render` |
| Pausa | Botão "Pausar" fora do canvas, com `aria-pressed`. Movimento automático por mais de 5 segundos precisa dele (WCAG 2.2.2) |
| Menos movimento | Com `prefers-reduced-motion: reduce`, desenhe um quadro e pare |
| Nome | `<canvas role="img" aria-label="Dois frascos de esmalte de vidro, vinho e rosa">` |
| Sem WebGL | Envolva a criação em `try` e mostre o desenho ou a foto estática no lugar |
| Bateria e peso | `setPixelRatio(Math.min(devicePixelRatio, 2))`; um objeto por página; confira o peso no celular com o verificador |
| Arrastar | Arrastar para girar é extra. Nada da tarefa depende de gesto |

**O verificador** aponta canvas grande sem nome (`a11y-canvas-nome`). Para os três primeiros com pelo menos 120 × 80 px, compara duas capturas com movimento reduzido ativo desde o carregamento (`a11y-canvas-movimento`) e outras duas sem redução, procurando um controle de pausa na página (`a11y-canvas-pausa`). Diferenças de pixels podem vir do carregamento ou de elementos sobrepostos. Confira a duração, o funcionamento da pausa e o contraste à mão. Mantenha o texto no HTML.

## Nível 3 — Estúdio para foto de produto

Quando basta ver o objeto, renderize uma vez e entregue a imagem. Na vitrine da Lúnula, os frascos em tempo real usavam 134 KB de JavaScript comprimido. A versão estática usou um WebP de 40 KB no computador e de 15 KB no celular. A luz, as sombras e o vidro já estavam na imagem.

Copie a pasta [assets/estudio-3d](../../assets/estudio-3d) da skill para `design/estudio-3d/` no projeto. Edite a cópia. Ambos os exemplos usam três frascos e quatro amostras de esmalte, fundo curvo, três luzes retangulares e câmera automática. Substitua o bloco `PRODUTO` e as cores pelas da marca. No Blender, inclua em `produto` os objetos que determinam o enquadramento. No navegador, adicione-os ao grupo `produto`.

| Escolha | Blender com Cycles | Navegador com WebGPU |
| --- | --- | --- |
| Quando usar | Marca impressa no objeto, chanfros, cena editável, máquina sem WebGPU | Cena feita em JavaScript, GPU compatível e máquina sem Blender |
| Ambiente testado | Blender 5.3.1, CPU Intel Core i5-1135G7, 4 núcleos e 8 processadores lógicos | Node 24, Chrome sem janela, Intel Iris Xe |
| Medição local da primeira cena | 1600 × 1000, até 128 amostras com remoção de ruído, 5 min 09 s no blush e 4 min 12 s no vinho | 800 × 500, 24 amostras, 31 s de render. Para a imagem final, comece com 200 amostras e inspecione o ruído |
| Arquivos | PNG, WebPs opcionais e cena `.blend` opcional | PNG e WebPs de 1200 e 800 px por padrão |

### Blender sem interface

Na raiz do projeto, teste uma prévia. Use o executável do Blender com o Python que o acompanha.

```bash
blender --background --factory-startup --python-exit-code 1 --python design/estudio-3d/blender-cena.py -- --saida design/imagens/previa.png --largura 640 --altura 400 --amostras 24
```

No Windows com instalação portátil em `ferramentas/blender`, o PowerShell aceita o caminho completo. Este exemplo gera os arquivos finais com fundo vinho.

```powershell
& "$HOME\ferramentas\blender\blender.exe" --background --factory-startup --python-exit-code 1 --python design/estudio-3d/blender-cena.py -- --saida design/imagens/frascos.png --blend design/estudio-3d/frascos.blend --tamanhos 1200,800 --fundo 7d1a3a --cores e86a8e,f7d3da,c2185b,f1c4b8 --amostras 128
```

- Acrescente `--texto "Marca" --fonte design/estudio-3d/fontes/marca.ttf` para aplicar o nome. Use TTF ou OTF. Se só houver WOFF2 variável, fixe o peso com fontTools e exporte a fonte estática com a licença ao lado. O script incorpora a fonte ao `.blend` quando informada. Confira a permissão para distribuí-la.
- Controle a câmera com `--angulo 9 --margem 1.3` e a potência da luz principal com `--luz 1100`. Para o exemplo, passe três ou mais cores de seis dígitos, separadas por vírgula sem espaços.
- Os parâmetros da cena vêm depois de `--`. A opção do Blender `--python-exit-code 1` faz a automação detectar erros do script. Confira os arquivos antes de entregar.

### Chrome ou Edge sem janela

Monte o pacote uma vez na pasta de trabalho das cenas. Guarde `package-lock.json` e use `npm ci` nas próximas montagens. A API WebGPU do renderizador ainda muda entre versões.

```bash
cd design/estudio-3d
npm init -y
npm install --save-exact three@0.187.0 three-gpu-pathtracer@0.0.31 three-mesh-bvh@0.10.1 esbuild@0.28.2
npx esbuild entrada.mjs --bundle --minify --format=iife --outfile=vendor/estudio.min.js
cd ../..
```

Com a skill instalada na pasta do projeto, rode da raiz.

```bash
node .agents/skills/kit-frontend/scripts/estudio-3d.mjs design/estudio-3d/cena-modelo.html --nome frascos --saida design/imagens --amostras 200 --largura 1600 --altura 1000 --tamanhos 1200,800 --param "fundo=#7d1a3a" --param "cores=e86a8e,f7d3da,c2185b,f1c4b8"
```

Pelo clone, use `node ../kit-frontend/bin/kit.mjs estudio-3d` com os mesmos argumentos. Para uma prévia, use `--largura 800 --altura 500 --amostras 24 --tamanhos 400`. Repita `--param` para ajustar `angulo`, `margem`, `ceu-alto` e `ceu-baixo`. Use `--limite` em minutos se precisar de mais de 30 minutos.

O processo usa um perfil temporário com `--enable-unsafe-webgpu`. Execute apenas cenas de confiança numa pasta dedicada. O servidor escuta em `127.0.0.1` e só aceita os nomes de saída previstos. Se a GPU funcionar apenas com janela, acrescente `--so-servidor`, abra o endereço impresso e encerre com Ctrl+C depois da gravação. Sem WebGPU, use a opção com Blender.

### Entrega na página

Publique só as imagens. Deixe título, descrição e chamada para ação no HTML. Descreva o objeto em `alt` ou use `alt=""` quando a imagem for decorativa.

```html
<picture>
  <source media="(max-width: 800px)" srcset="imagens/frascos-800.webp">
  <img src="imagens/frascos-1200.webp" width="1200" height="750"
       alt="Três frascos de esmalte rosa, blush e framboesa sobre fundo vinho">
</picture>
```

Confira os dois tamanhos e registre ferramenta, parâmetros, tempo, licença e origem em `design/midia.md`. Acompanhe o peso e o recorte na tela do celular.

### O que conferir no render

- **Faixa escura na parede.** A luz retangular ilumina só um lado. Afaste a contraluz lateral até o limite do feixe sair do quadro.
- **Cor lavada.** Na Lúnula, o rosa ficou quase branco com AgX. Os exemplos usam `Khronos PBR Neutral` no Blender e `NeutralToneMapping` no navegador.
- **Letras duplicadas ou ilegíveis.** Use tinta clara ou escura conforme o esmalte. Confira a sombra e a reflexão das letras no vidro. Confira também o acento e a largura do nome na menor imagem.
- **WebP com uma cor só.** O navegador pode descartar o quadro da GPU enquanto grava o PNG. Copie o canvas imediatamente após `renderSample()`, componha sobre o fundo opaco e gere todos os tamanhos a partir dessa cópia.

### Integrações opcionais

O [catálogo](bibliotecas.md#estúdio-3d-e-repositórios) reúne licenças e links. As opções abaixo foram consultadas e ficaram fora do teste de render.

- **Blender aberto com uma pessoa acompanhando.** O [MCP for Blender](https://github.com/ahujasid/mcp-for-blender) executa Python, captura a cena e pode consultar o Poly Haven. Salve o trabalho antes e mantenha a conexão local. O padrão é `localhost` na porta 9876. O envio de conteúdo depende de consentimento. Para desligar inclusive o registro mínimo de uso, defina `DISABLE_TELEMETRY=true`. A receita sem janela dispensa a extensão.
- **Modelo a partir de imagem.** Confira GPU e licença de TRELLIS ou Hunyuan3D-2. Serviços como Rodin, Meshy e Tripo podem ter custo e transmitir dados a terceiros. Verifique as condições antes de enviar material. Um modelo externo precisa de importação no bloco `PRODUTO`, por exemplo com um carregador de glTF.
- **Objeto interativo.** Se girar o objeto ajuda a decidir, avalie `MeshTransmissionMaterial` e `AccumulativeShadows` de `@pmndrs/vanilla`. O repositório threejs-skills tem exemplos de materiais, iluminação e pós-processamento. Aplique as regras do nível 2.

## O que ficou de fora e por quê

| Recurso | Motivo |
| --- | --- |
| Zdog | Pseudo-3D sem luz nem reflexo. Última versão no npm de 2022, ainda "beta" segundo o site. O nível 1 e o Three.js cobrem os dois lados |
| Spline, Rive, Lottie, model-viewer com modelo pronto | Pedem arquivo feito por pessoa em outra ferramenta, banco de modelos ou plano pago. Custos e licenças em `references/recursos/bibliotecas.md` |
