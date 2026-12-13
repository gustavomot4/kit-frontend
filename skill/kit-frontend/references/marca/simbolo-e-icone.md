<!-- prompt-unico:inicio -->
# Símbolo e ícone de aplicativo

Síntese: quadrado só no ícone de app e de aba; na tela, logo sem fundo (G17). Antes de mostrar, rode `scripts/prancha-marca.mjs` e olhe o PNG. Duas ideias aprovadas são duas opções, não um símbolo.
<!-- prompt-unico:fim -->

Origem: logo de um app de bicos feito sem o kit, em 13/12/2026 (`docs/testes/2026-12-13-logo-sem-kit`, no repositório do kit). Estas regras cobrem o que faltou naquele trabalho. O logotipo tipográfico continua em `references/marca/criar-marca.md`.

## Ícone não é logo na tela

| Lugar | O que vai | Por quê |
| --- | --- | --- |
| Ícone de aplicativo, aba do navegador, atalho | Símbolo sobre fundo próprio, que a plataforma recorta | O sistema exige a forma |
| Barra, cabeçalho, rodapé, tela de entrada | Logotipo ou símbolo sem fundo, na versão que respira no fundo | G17: "a logo dentro desse quadrado fica muito feia" |
| Alto contraste, carimbo, bordado | Versão em uma cor, sem fundo | Com fundo próprio, a versão em uma cor vira um bloco |

Entregue os dois arquivos: `design/marca/icone.svg`, com fundo, para aplicativo e aba, e `design/marca/simbolo.svg`, sem fundo, para a tela e para uma cor.

## Ícone de aplicativo

- **Área segura.** No ícone mascarável do manifesto web, a plataforma pode cortar o que fica fora de um círculo central com 80% da largura. O essencial fica dentro dele.
- **Fundo até a borda** na versão mascarável. A plataforma desenha o canto.
- **16 px.** Na aba, o símbolo precisa ser reconhecido em um ou dois traços. Serrilha, contorno duplo e texto pequeno somem: simplifique a versão pequena ou o próprio símbolo.
- **Uma ideia.** Se o símbolo precisa de duas formas para se explicar, a ideia ainda não está forte.

## Nome com caracteres que se confundem

- Pares que mais confundem: 1, l e I; 0 e O; rn e m; cl e d. Em muitas fontes geométricas, o "1" tem bandeira curta e parece "l".
- Confira o logotipo com 24 px de altura. Se confundir, troque a fonte ou redesenhe o caractere no SVG e registre no `DESIGN.md`.
- O mesmo caractere desenhado vai no símbolo e no logotipo.

## Rodadas de símbolo

- **Prancha antes de opinião.** `node scripts/prancha-marca.mjs design/marca --nome "Nome"` gera um HTML e um PNG com cada SVG da pasta. Abra o PNG antes de mostrar: num teste real, a primeira rodada saiu "bugada" porque ninguém olhou.
- **Cor vem da paleta.** Gere com `scripts/paleta.mjs` e confira contra `references/marca/anti-generico.md` antes de pintar o símbolo. Mostre a paleta no símbolo e num pedaço de tela, com o contraste do botão calculado.
- **Gostar de duas ideias não é pedir a mistura.** Desenvolva cada uma à parte e junte só quando o dono pedir ("Como ele decide", em `references/gosto/perfil.md`).
- **Limite do agente.** Depois de duas rodadas sem acerto no símbolo, proponha gerador de imagem ou designer com o prompt de `assets/modelos/prompt-logo.md`. O agente redesenha em vetor o que o dono escolher e roda a prancha de novo.

## Sinais do dono, 13/12/2026

Marca de um app de bicos. Sinais de um projeto só: viram regra em `references/gosto/perfil.md` quando aparecerem em outro.

| Tela e opções | Escolha | O que sugere |
| --- | --- | --- |
| Quatro símbolos de "1" em quatro paletas | Gostou da paleta violeta e lima; "as logos parecem que veio bugadas" | A execução pesa tanto quanto a ideia. Olhe a imagem antes de mostrar |
| Oito símbolos na mesma paleta | **Balão e moeda**: "interessante a sacada do balão e muito promissor a sacada da moeda" | Prefere símbolo ligado ao que o produto faz, combinar e receber, a forma abstrata |
| Os dois juntos num símbolo | "juntando os dois ficou ridiculo" | Misturar é decisão dele |
| Paletas aplicadas ao símbolo e a um pedaço de tela | "acho que essa cor não me interessa mais" para violeta e lima (`#5b3df5`, `#c6f432`); pediu "cores mais jovens algo mais digital futuristga", e também "mais serias" e "mais vivas com energia" | Quer ver a personalidade da cor em grupos antes de escolher |

## O que a prancha confere

| Item | Como | Resultado |
| --- | --- | --- |
| `<text>` dentro do SVG | Lendo o arquivo | Falha: depende da fonte instalada. Converta com `scripts/logotipo.py` |
| Sem `viewBox` | Lendo o arquivo | Falha: o desenho não acompanha o lugar |
| Imagem dentro do SVG | Lendo o arquivo | Aviso: o logo precisa ser vetor |
| Fundo quadrado | Retângulo do tamanho do desenho | Aviso: use a versão sem fundo na tela e em uma cor |
| 1, l, I, 0, O no nome | Lendo `--nome` | Aviso: confira na imagem |
| Tamanhos, fundos, uma cor, recorte, área segura, barra | Na imagem | Com o olho |

Sai com 0 sem falha, 1 com falha e 2 sem navegador para a captura (o HTML fica gravado).
