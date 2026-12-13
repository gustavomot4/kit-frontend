# Prompt para gerar logo em outro modelo

Use quando o símbolo pede mais que o agente consegue desenhar (`references/marca/simbolo-e-icone.md`). Preencha com o `MARCA.md` e a paleta do `DESIGN.md`. Modelos de imagem costumam responder melhor em inglês: traduza o bloco inteiro, sem mudar os requisitos. O resultado volta para o agente redesenhar em vetor e rodar `scripts/prancha-marca.mjs`.

```text
Crie a identidade de marca (logo) de {{tipo de produto}} chamado "{{nome}}".

O produto: {{o que faz, para quem, em uma ou duas frases}}. {{o que o nome quer dizer}}.
{{o que o produto não é, se o dono disse}}.

Personalidade: {{três palavras do MARCA.md, cada uma com o que recusa}}.

Ideias para explorar, cada uma SEPARADAMENTE, sem juntar duas no mesmo símbolo:
1. {{ideia que o dono aprovou}}
2. {{outra ideia aprovada}}
Também vale uma direção só tipográfica, em que o próprio nome é o símbolo.

Cores: {{cor principal e papel}}, {{cor de destaque e papel}}, {{cor de texto e fundo escuro}},
{{fundo claro}}.

Requisitos:
- Grafia exata: "{{nome}}".
- {{caracteres que se confundem no nome, e como devem se distinguir}}.
- O símbolo funciona sozinho como ícone de aplicativo e continua legível com 16 px.
- Formas planas e geométricas, sem degradê, sombra, 3D nem textura.
- Funciona em fundo claro, em fundo escuro e em uma cor só.
- Evitar: {{clichês do setor e os já reprovados pelo dono}}.

Entregue {{número}} propostas diferentes. Em cada uma, mostre o símbolo como ícone de aplicativo,
o logo completo em fundo claro e em fundo escuro, e uma frase sobre a ideia.
```

## Antes de entregar o prompt

- [ ] Cada ideia citada foi aprovada pelo dono, nas palavras dele.
- [ ] As cores saem do `DESIGN.md`, não do gosto do momento.
- [ ] A lista de "evitar" traz o que o dono já reprovou neste projeto.
- [ ] Nada de nome, logo ou texto de outra empresa como referência a copiar.
