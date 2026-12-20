<!-- prompt-unico:inicio -->
# Bibliotecas e geração de mídia

Use o que já existe no projeto e resolva o que for possível com HTML/CSS. Confira licença e peso antes de instalar. Use a biblioteca pelo comportamento, com aparência própria. React Aria/Radix/Ark para interação; Phosphor, Iconoir e Tabler para ícones; Fontsource para fontes locais; Motion para movimento; ECharts ou SVG para gráficos; `graficos.md` para textura, 2.5D e 3D. Sirva ativos locais em produção, preserve teclado, alvos e movimento reduzido. Escolha ícones pelo significado reconhecido no contexto e use rótulos quando necessário.

## Gerar imagem, vídeo, som e 3D

Prefira material próprio, mídia gerada com direção artística definida, ilustração de domínio ou ausência de mídia quando não houver função. Use gerador disponível; registre estilo, fonte, limitações e prompts em `design/midia.md`. Imagem e ilustração devem conversar com a paleta, a tarefa e o público. Entregue WebP/AVIF com dimensões e alt, faça lazy loading fora da primeira dobra e confira o peso. Vídeo com pausa, 3D com alternativa estática. Não apresente um rosto gerado como cliente real.
<!-- prompt-unico:fim -->

# Catálogo detalhado

Catálogo para não escrever à mão o que já existe, e para conseguir o que um agente sozinho não produz: imagem, vídeo, som e 3D. Licença e tamanho conferidos no npm em 30/10/2026, salvo marcação. Confira de novo antes de instalar.

## Regras

1. **O que o projeto já usa vem primeiro.** Só acrescente se resolver um problema real da tela.
2. **O nativo vem antes:** CSS para transição, `<dialog>` para diálogo, `<details>` para expansível, `popover` para balão.
3. **Antes de instalar:** `npm view <pacote> license dist.unpackedSize`. Sem licença clara, não use em produto.
4. **Protótipo pode usar CDN.** Produção instala com versão fixa e serve do próprio projeto.
5. **Biblioteca pronta traz a aparência pronta.** Use o comportamento e troque o visual (`references/marca/anti-generico.md`).
6. **Movimento e 3D custam.** Respeite `prefers-reduced-motion`, ofereça alternativa estática e meça o peso num celular simples.

## Código

| Precisa de | Use | Pacote | Licença | Observação |
| --- | --- | --- | --- | --- |
| Diálogo, combobox, abas e menus acessíveis em React | React Aria Components | `react-aria-components` | Apache-2.0 | O mais completo em acessibilidade. Sem visual |
| O mesmo, em peças separadas | Radix Primitives | `@radix-ui/react-dialog` e outros | MIT | Base do shadcn/ui |
| O mesmo, fora do React | Ark UI | `@ark-ui/react`; há versões para outros frameworks (não conferidas) | MIT | Sem visual |
| Ícones com personalidade | Phosphor | `@phosphor-icons/web`; em HTML estático, os SVG de `@phosphor-icons/core` | MIT | Seis pesos, inclusive duotone. Embuta o SVG no HTML com `fill="currentColor"`: ícone por `mask-image: url()` não aparece quando a página abre como arquivo (teste de 19/12/2026) |
| Ícones de traço | Iconoir, Tabler | `iconoir`, `@tabler/icons-webfont` | MIT; a Tabler não declara no npm: confira | Boas opções ao Lucide |
| Ícones padrão de gerador | Lucide | `lucide` | ISC | Serve, mas é a escolha de inércia. Decida |
| Fonte servida pelo projeto | Fontsource | `@fontsource-variable/<familia>` | A da fonte: confira | Sem CDN em produção, por causa da LGPD. Qual escolher: `references/recursos/fontes.md` |
| Gerar paleta com contraste | `scripts/paleta.mjs` | Nenhum | Do kit | Parte de uma cor e calcula todos os pares |
| Logotipo em curvas | `scripts/logotipo.py`, com fonttools; em JavaScript, opentype.js | `fonttools` (pip), `opentype.js` | fonttools: MIT, por conhecimento geral; opentype.js: MIT | `logotipo.py` aplica o kerning da fonte: confira no olho |
| Reduzir fonte a um subconjunto | pyftsubset, subset-font | `fonttools` (pip), `subset-font` | subset-font: BSD-3-Clause | Fonte com subconjunto latino pesa bem menos |
| Animação de interface | Motion | `motion` | MIT | Para o que CSS não resolve |
| Animação com linha do tempo e rolagem | GSAP | `gsap` | Licença própria do Webflow, gratuita com plugins (lida em 20/12/2026); não é de código aberto e proíbe ferramenta concorrente do Webflow | Para peças de marca |
| Animação feita em ferramenta | dotLottie, Rive | `@lottiefiles/dotlottie-web`, `@rive-app/canvas` | Runtimes MIT | Pedem arquivo feito por pessoa no editor. Exportação grátis do Rive leva tela da Rive (sem ela, a partir de US$ 9 por mês, em 20/12/2026). Leia a licença de cada animação da comunidade LottieFiles. A Hyper3D carrega Rive |
| Carrossel | Embla, Swiper | `embla-carousel`, `swiper` | MIT | Embla é o menor. Swiper aparece em Nubank, 99 e Fortnite. Siga as regras de pausa |
| Rolagem suavizada | Lenis | `lenis` | MIT | Evite salvo pedido: mexe na rolagem nativa e no zoom |
| Traço à mão sobre um destaque | Rough.js | `roughjs` | MIT | 8 KB comprimido. Semente fixa; receita em `graficos.md` |
| Modelo 3D pronto numa página | model-viewer | `@google/model-viewer` | Apache-2.0 | Tem `alt` e carrega `.glb`. Pede o modelo: banco CC0 ou gerador |
| Objeto 3D gerado em código | Three.js | `three` | MIT | Desde a 0.187 só vem em módulos: empacote o que usa (134 KB comprimido no teste). Regras e receita em `graficos.md` |
| Cena feita em editor visual | Spline | `@splinetool/viewer` | Sem licença no npm. Plano grátis com marca d'água; sem ela, a partir de US$ 12 por mês; os termos permitem treinar modelos com dados do conteúdo (lidos em 20/12/2026) | Pede uma pessoa no editor e plano pago |
| Gráfico completo | ECharts | `echarts` | Apache-2.0 | Grande; importe só os módulos usados |
| Gráfico sob medida em React | visx | `@visx/visx` | MIT | Peças de baixo nível |
| Gráfico simples | SVG à mão | Nenhum | Nenhuma | Costuma bastar e pesa quase nada |
| Conversão e cálculo de cor | culori | `culori` | MIT | OKLCH para sRGB, usado para gerar paletas |
| Escalas de cor prontas | Radix Colors | `@radix-ui/colors` | MIT | Use a lógica; os valores prontos viram padrão |
| Varredura extra de acessibilidade | axe | `@axe-core/playwright` | MPL-2.0 | Complementa `scripts/verificar.mjs` em projeto com Playwright |

## Estúdio 3D e repositórios

Para uma imagem de capa, renderize antes de publicar. A [receita do estúdio](graficos.md) mostra como trocar o produto, luzes e cores, gerar PNG e WebP e guardar a cena editável. Fontes consultadas em 20/12/2026.

| Uso | Recurso | Licença e cuidados | Evidência no kit |
| --- | --- | --- | --- |
| Foto de produto sem janela | [Blender](https://www.blender.org/) com Cycles e `assets/estudio-3d/blender-cena.py` | [GPL](https://www.blender.org/about/license/). Confira também os direitos dos modelos e fontes incorporados | Testado no Blender 5.3.1 com CPU, fonte TTF, PNG, WebP e arquivo editável |
| Foto no navegador da máquina de trabalho | [Three.js](https://github.com/mrdoob/three.js), [three-gpu-pathtracer](https://github.com/gkjohnson/three-gpu-pathtracer), [three-mesh-bvh](https://github.com/gkjohnson/three-mesh-bvh) e [esbuild](https://github.com/evanw/esbuild) | MIT. Fixe as quatro versões de `entrada.mjs`, inclusive a dependência de geometria | Testado em Chrome com WebGPU. Mantenha o pacote fora do site |
| Ajustar uma cena numa sessão acompanhada | [MCP for Blender](https://github.com/ahujasid/mcp-for-blender) | GPL-3.0 ou posterior desde a versão 2.4.0. Executa Python e tem integrações externas. Veja os cuidados no guia | Consulta ao repositório. Opcional |
| Refração e sombras ao girar o objeto | [drei-vanilla](https://github.com/pmndrs/drei-vanilla), pacote `@pmndrs/vanilla` | MIT. Meça o custo no celular e ofereça imagem estática | Consulta ao repositório |
| Exemplos de luz, câmera e materiais para agentes | [threejs-skills](https://github.com/CloudAI-X/threejs-skills) | MIT. Confira a versão de Three.js de cada exemplo | Consulta ao repositório |
| Criar malha a partir de imagem | [TRELLIS](https://github.com/microsoft/TRELLIS) ou [Hunyuan3D-2](https://github.com/Tencent-Hunyuan/Hunyuan3D-2) | TRELLIS tem modelos e a maior parte do código sob MIT, com exceções nos submódulos. Hunyuan3D-2 tem [licença própria com limites territoriais](https://github.com/Tencent-Hunyuan/Hunyuan3D-2/blob/main/LICENSE) | Consulta aos repositórios. Confira os requisitos de GPU |

## Mídia pronta

Baseado em conhecimento geral, não conferido nesta rodada. Confirme a licença de cada arquivo.

| Precisa de | Onde |
| --- | --- |
| Modelos 3D, texturas e iluminação | Poly Haven, ambientCG |
| Modelos 3D estilizados, para jogo | Kenney |
| Fontes | Google Fonts, Fontshare |
| Foto | Unsplash, Pexels. Banco de imagem denuncia: é o último recurso |

## Gerar imagem, vídeo, som e 3D com IA

Sem imagem, a tela fica sem a principal coisa que os sites admirados têm (`references/marca/criatividade.md`). Ordem de preferência:

1. Foto e material reais do negócio.
2. Mídia gerada com um estilo único, escrito no `DESIGN.md`.
3. Ilustração própria em SVG, feita pelo agente.
4. Nenhuma imagem. Banco de imagem só se o resto não for possível.

| Ferramenta | O que faz | Como o agente usa |
| --- | --- | --- |
| [CozyGPU](https://cozygpu.com/models) | Monta 12 modelos abertos (6 de imagem, 4 de vídeo, 2 de áudio) em GPU na nuvem, na conta RunPod do dono, com cobrança por segundo de uso | A página não cita API. O agente escreve os prompts em `design/midia.md` e o dono gera |
| [Hyper3D Rodin](https://hyper3d.ai/pt) | Gera modelo 3D a partir de texto ou imagem | O site cita API e integrações, não testadas. Exporte `.glb` e mostre com `model-viewer` |

Se o ambiente tiver um gerador disponível, use-o. Se não tiver, não finja: entregue `design/midia.md` (modelo em `assets/modelos/midia.md`) e um substituto do tamanho exato na tela.

**Regras para o que é gerado:**

- **Um estilo só.** Escreva um parágrafo de estilo no `DESIGN.md` e repita em todo prompt. Imagens sem unidade denunciam mais que nenhuma.
- **Nada de pessoa falsa como real.** Rosto gerado não pode se passar por cliente, funcionário ou depoimento. Sem imagem de pessoa real sem autorização.
- **Licença por modelo.** Modelos abertos têm licenças diferentes, e alguns proíbem uso comercial. Registre a licença em `design/midia.md`.
- **Sem marca nem personagem de terceiros.**
- **Entrega técnica:** WebP ou AVIF, `width` e `height` declarados, `alt` real, `loading="lazy"` fora da primeira dobra. Vídeo com pausa, sem som automático e com imagem estática para movimento reduzido.
- **Confira antes de usar:** mãos, texto dentro da imagem e detalhes do setor costumam sair errados.
